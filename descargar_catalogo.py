#!/usr/bin/env python3
"""Exporta el catálogo de la API y descarga fotos con licencias reutilizables."""

from __future__ import annotations

import argparse
from collections import Counter
import ipaddress
import json
import os
import re
import sys
import time
import unicodedata
from datetime import datetime, timezone
from pathlib import Path
from typing import Any
from urllib.error import HTTPError, URLError
from urllib.parse import urlencode, urlparse, urlsplit, urlunsplit
from urllib.request import HTTPRedirectHandler, Request, build_opener


COMMONS_API = "https://commons.wikimedia.org/w/api.php"
COMMONS_IMAGE_HOSTS = {"upload.wikimedia.org", "thumb.wikimedia.org"}
OPENVERSE_API = "https://api.openverse.org/v1/images/"
PEXELS_API = "https://api.pexels.com/v1/search"
FLICKR_API = "https://www.flickr.com/services/rest/"
IMAGE_MIME_TYPES = {"image/jpeg", "image/png", "image/webp"}
OPEN_LICENSES = {"cc0", "pdm", "by", "by-sa"}
FLICKR_LICENSES = {
    "4": ("CC BY 2.0", "https://creativecommons.org/licenses/by/2.0/"),
    "5": ("CC BY-SA 2.0", "https://creativecommons.org/licenses/by-sa/2.0/"),
    "9": ("CC0 1.0", "https://creativecommons.org/publicdomain/zero/1.0/"),
    "10": ("Public Domain Mark 1.0", "https://creativecommons.org/publicdomain/mark/1.0/"),
    "11": ("CC BY 4.0", "https://creativecommons.org/licenses/by/4.0/"),
    "12": ("CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0/"),
}
DOWNLOAD_HOSTS = {
    "commons": COMMONS_IMAGE_HOSTS,
    "pexels": {"images.pexels.com"},
    "flickr": {"live.staticflickr.com"},
}
LIST_KEYS = ("ciudades", "tipos", "rutas", "paradas", "content", "data")
MAX_IMAGE_BYTES = 20 * 1024 * 1024
COMMONS_REQUEST_DELAY = 0.25
_last_commons_request = 0.0
_last_openverse_request = 0.7
_last_flickr_request = 0.25


class DownloadError(Exception):
    """Error recuperable al consultar la API o descargar un recurso."""


def validate_public_https_url(url: str) -> None:
    parsed = urlparse(url)
    if parsed.scheme != "https" or not parsed.hostname:
        raise DownloadError("Solo se permiten URLs HTTPS con nombre de host.")
    try:
        address = ipaddress.ip_address(parsed.hostname)
    except ValueError:
        return
    if not address.is_global:
        raise DownloadError("Se rechazó una URL de imagen con dirección IP no pública.")


class PublicHttpsRedirectHandler(HTTPRedirectHandler):
    def redirect_request(
        self,
        request: Request,
        response: Any,
        code: int,
        message: str,
        headers: Any,
        new_url: str,
    ) -> Request | None:
        validate_public_https_url(new_url)
        return super().redirect_request(request, response, code, message, headers, new_url)


def fetch_json(
    url: str,
    params: dict[str, str],
    timeout: int,
    user_agent: str,
    extra_headers: dict[str, str] | None = None,
) -> Any:
    request_url = f"{url}?{urlencode(params)}"
    headers = {"User-Agent": user_agent}
    headers["Accept"] = "application/json"
    if extra_headers:
        headers.update(extra_headers)
    request = Request(request_url, headers=headers)
    for attempt in range(4):
        try:
            with build_opener(PublicHttpsRedirectHandler()).open(request, timeout=timeout) as response:
                return json.loads(response.read().decode("utf-8"))
        except HTTPError as error:
            if error.code not in {429, 500, 502, 503, 504} or attempt == 3:
                raise DownloadError(f"No se pudo consultar {url}: {error}") from error
            retry_after = error.headers.get("Retry-After")
            delay = float(retry_after) if retry_after and retry_after.isdigit() else 2 ** attempt
            time.sleep(min(delay, 30))
        except (URLError, TimeoutError, json.JSONDecodeError) as error:
            if attempt == 3:
                raise DownloadError(f"No se pudo consultar {url}: {error}") from error
            time.sleep(2 ** attempt)
    raise DownloadError(f"No se pudo consultar {url} tras varios intentos.")


def extract_list(payload: Any, label: str) -> list[dict[str, Any]]:
    if isinstance(payload, list):
        return payload
    if isinstance(payload, dict):
        for key in LIST_KEYS:
            if isinstance(payload.get(key), list):
                return payload[key]
    raise DownloadError(f"La respuesta de {label} no contiene una lista reconocible.")


def api_get_list(api_base: str, resource: str, timeout: int, user_agent: str) -> list[dict[str, Any]]:
    payload = fetch_json(f"{api_base.rstrip('/')}{resource}", {}, timeout, user_agent)
    return extract_list(payload, resource)


def require_id(entity: dict[str, Any], label: str) -> Any:
    entity_id = entity.get("id")
    if entity_id is None:
        raise DownloadError(f"Un elemento de {label} no contiene el campo id.")
    return entity_id


def entity_name(entity: Any) -> str:
    if isinstance(entity, dict):
        for key in ("nombre", "name", "nombreCiudad"):
            value = entity.get(key)
            if value:
                return str(value)
    if isinstance(entity, str):
        return entity
    return ""


def fetch_catalog(api_base: str, timeout: int, user_agent: str) -> tuple[dict[str, Any], list[dict[str, Any]]]:
    cities = api_get_list(api_base, "/ciudades/", timeout, user_agent)
    types = api_get_list(api_base, "/tipos/", timeout, user_agent)
    routes: list[dict[str, Any]] = []
    stops: list[dict[str, Any]] = []
    photo_targets: list[dict[str, Any]] = []
    cities_with_stops: set[str] = set()
    seen_routes: set[str] = set()
    seen_stops: set[str] = set()

    for city in cities:
        city_id = require_id(city, "ciudades")
        city_key = str(city_id)
        city_name = entity_name(city)
        country_name = entity_name(city.get("pais"))
        city_routes = api_get_list(
            api_base,
            f"/rutas/ciudad/{city_id}",
            timeout,
            user_agent,
        )

        for route in city_routes:
            route_id = require_id(route, "rutas")
            route_key = str(route_id)
            if route_key not in seen_routes:
                routes.append(route)
                seen_routes.add(route_key)

            route_stops = api_get_list(
                api_base,
                f"/paradas/ruta/{route_id}",
                timeout,
                user_agent,
            )
            for stop in route_stops:
                stop_id = stop.get("id")
                stop_key = f"{city_key}:{stop_id}" if stop_id is not None else (
                    f"{city_key}:{route_key}:{entity_name(stop)}"
                )
                if stop_key in seen_stops:
                    continue
                stops.append(stop)
                seen_stops.add(stop_key)
                cities_with_stops.add(city_key)
                photo_targets.append({
                    "ciudad": city_name,
                    "pais": country_name,
                    "ruta": entity_name(route),
                    "punto": entity_name(stop) or city_name,
                    "paradaId": stop_id,
                    "fotos": [],
                })

    for city in cities:
        if str(city.get("id")) not in cities_with_stops:
            city_name = entity_name(city)
            photo_targets.append({
                "ciudad": city_name,
                "pais": entity_name(city.get("pais")),
                "ruta": "",
                "punto": city_name,
                "paradaId": None,
                "fotos": [],
            })

    return {
        "descargadoEn": datetime.now(timezone.utc).isoformat(),
        "apiBase": api_base.rstrip("/"),
        "ciudades": cities,
        "tipos": types,
        "rutas": routes,
        "paradas": stops,
    }, photo_targets


def commons_images(
    query: str,
    timeout: int,
    user_agent: str,
) -> list[dict[str, Any]]:
    global _last_commons_request
    delay = COMMONS_REQUEST_DELAY - (time.monotonic() - _last_commons_request)
    if delay > 0:
        time.sleep(delay)
    payload = fetch_json(
        COMMONS_API,
        {
            "action": "query",
            "generator": "search",
            "gsrsearch": query,
            "gsrnamespace": "6",
            "gsrlimit": "50",
            "prop": "imageinfo",
            "iiprop": "url|mime|extmetadata",
            "iiurlwidth": "1200",
            "format": "json",
            "origin": "*",
        },
        timeout,
        user_agent,
    )
    _last_commons_request = time.monotonic()
    pages = payload.get("query", {}).get("pages", {})
    candidates: list[dict[str, Any]] = []
    if not isinstance(pages, dict):
        return candidates

    for page in pages.values():
        image_info_list = page.get("imageinfo", [])
        if not image_info_list:
            continue
        image_info = image_info_list[0]
        mime = image_info.get("mime", "").lower()
        image_url = image_info.get("thumburl") or image_info.get("url")
        page_url = image_info.get("descriptionurl")
        parsed_url = urlparse(image_url or "")
        if (
            mime not in IMAGE_MIME_TYPES
            or not image_url
            or not page_url
            or parsed_url.scheme != "https"
            or parsed_url.hostname not in COMMONS_IMAGE_HOSTS
        ):
            continue

        metadata = image_info.get("extmetadata", {})

        def metadata_value(key: str) -> str:
            value = metadata.get(key, {})
            return str(value.get("value", "")) if isinstance(value, dict) else ""

        candidates.append({
            "titulo": page.get("title", ""),
            "url": image_info.get("url", image_url),
            "urlMiniatura": image_info.get("thumburl", image_url),
            "paginaFuente": page_url,
            "tipoMime": mime,
            "licencia": metadata_value("LicenseShortName"),
            "urlLicencia": metadata_value("LicenseUrl"),
            "autor": metadata_value("Artist"),
            "descripcion": metadata_value("ImageDescription"),
            "fuente": "Wikimedia Commons",
            "proveedor": "commons",
        })
    return candidates


def openverse_images(query: str, timeout: int, user_agent: str) -> list[dict[str, Any]]:
    global _last_openverse_request
    delay = 0.7 - (time.monotonic() - _last_openverse_request)
    if delay > 0:
        time.sleep(delay)
    payload = fetch_json(
        OPENVERSE_API,
        {
            "q": query,
            "page_size": "20",
            "license_type": "commercial",
            "filter_dead": "true",
        },
        timeout,
        user_agent,
    )
    _last_openverse_request = time.monotonic()
    results = payload.get("results", [])
    if not isinstance(results, list):
        return []

    candidates: list[dict[str, Any]] = []
    for result in results:
        license_name = str(result.get("license", "")).casefold()
        if license_name not in OPEN_LICENSES:
            continue
        filetype = str(result.get("filetype") or "").lower()
        if filetype and filetype not in {
            "jpg", "jpeg", "png", "webp", "image/jpeg", "image/png", "image/webp"
        }:
            continue
        image_url = result.get("url")
        page_url = result.get("foreign_landing_url")
        if not image_url or not page_url:
            continue
        try:
            validate_public_https_url(image_url)
        except DownloadError:
            continue
        candidates.append({
            "titulo": result.get("title") or result.get("id") or "Openverse image",
            "url": image_url,
            "urlMiniatura": result.get("thumbnail") or image_url,
            "paginaFuente": page_url,
            "tipoMime": filetype,
            "licencia": f"{license_name.upper()} {result.get('license_version') or ''}".strip(),
            "urlLicencia": result.get("license_url") or "",
            "autor": result.get("creator") or "",
            "autorUrl": result.get("creator_url") or "",
            "descripcion": result.get("title") or "",
            "fuente": f"Openverse ({result.get('provider') or result.get('source') or 'open source'})",
            "proveedor": "openverse",
        })
    return candidates


def pexels_images(
    query: str,
    timeout: int,
    user_agent: str,
    api_key: str,
) -> list[dict[str, Any]]:
    payload = fetch_json(
        PEXELS_API,
        {"query": query, "per_page": "80", "locale": "es-ES"},
        timeout,
        user_agent,
        {"Authorization": api_key},
    )
    results = payload.get("photos", [])
    if not isinstance(results, list):
        return []

    candidates: list[dict[str, Any]] = []
    for result in results:
        sources = result.get("src", {})
        image_url = sources.get("large") or sources.get("medium") or sources.get("original")
        page_url = result.get("url")
        if not image_url or not page_url:
            continue
        candidates.append({
            "titulo": result.get("alt") or f"Pexels photo {result.get('id', '')}",
            "url": sources.get("original") or image_url,
            "urlMiniatura": image_url,
            "paginaFuente": page_url,
            "tipoMime": "image/jpeg",
            "licencia": "Pexels License",
            "urlLicencia": "https://www.pexels.com/license/",
            "autor": result.get("photographer") or "",
            "autorUrl": result.get("photographer_url") or "",
            "descripcion": result.get("alt") or "",
            "fuente": "Pexels",
            "proveedor": "pexels",
        })
    return candidates


def flickr_images(
    query: str,
    timeout: int,
    user_agent: str,
    api_key: str,
) -> list[dict[str, Any]]:
    global _last_flickr_request
    delay = 0.25 - (time.monotonic() - _last_flickr_request)
    if delay > 0:
        time.sleep(delay)
    payload = fetch_json(
        FLICKR_API,
        {
            "method": "flickr.photos.search",
            "api_key": api_key,
            "text": query,
            "license": ",".join(FLICKR_LICENSES),
            "media": "photos",
            "content_type": "1",
            "safe_search": "1",
            "sort": "relevance",
            "extras": "license,url_l,url_c,url_m,owner_name",
            "per_page": "50",
            "page": "1",
            "format": "json",
            "nojsoncallback": "1",
        },
        timeout,
        user_agent,
    )
    _last_flickr_request = time.monotonic()
    if payload.get("stat") != "ok":
        raise DownloadError(f"Flickr respondió con error: {payload.get('message', 'respuesta inválida')}")
    photos = payload.get("photos", {}).get("photo", [])
    if not isinstance(photos, list):
        return []

    candidates: list[dict[str, Any]] = []
    for photo in photos:
        license_name, license_url = FLICKR_LICENSES.get(str(photo.get("license")), ("", ""))
        image_url = photo.get("url_l") or photo.get("url_c") or photo.get("url_m")
        photo_id = photo.get("id")
        owner_id = photo.get("owner")
        if not image_url or not photo_id or not owner_id or not license_name:
            continue
        parsed_url = urlparse(image_url)
        if parsed_url.scheme != "https" or parsed_url.hostname != "live.staticflickr.com":
            continue
        candidates.append({
            "titulo": photo.get("title") or f"Flickr photo {photo_id}",
            "url": image_url,
            "urlMiniatura": image_url,
            "paginaFuente": f"https://www.flickr.com/photos/{owner_id}/{photo_id}",
            "tipoMime": "image/jpeg",
            "licencia": license_name,
            "urlLicencia": license_url,
            "autor": photo.get("ownername") or "",
            "autorUrl": f"https://www.flickr.com/photos/{owner_id}",
            "descripcion": photo.get("title") or "",
            "fuente": "Flickr",
            "proveedor": "flickr",
        })
    return candidates


def available_sources(
    requested: list[str],
    pexels_key: str,
    flickr_key: str,
) -> tuple[list[str], list[str]]:
    source_keys = {"commons", "openverse", "pexels", "flickr"}
    unknown = [source for source in requested if source not in source_keys]
    enabled = [source for source in requested if source in source_keys]
    skipped: list[str] = []
    if "pexels" in enabled and not pexels_key:
        enabled.remove("pexels")
        skipped.append("Pexels no configurado: define la variable PEXELS_API_KEY.")
    if "flickr" in enabled and not flickr_key:
        enabled.remove("flickr")
        skipped.append(
            "Flickr no configurado: define FLICKR_API_KEY y confirma que sus términos "
            "permitan el uso previsto."
        )
    if unknown:
        raise DownloadError(f"Fuentes desconocidas: {', '.join(unknown)}.")
    return enabled, skipped


def search_source(
    source: str,
    query: str,
    timeout: int,
    user_agent: str,
    pexels_key: str,
    flickr_key: str,
) -> list[dict[str, Any]]:
    if source == "commons":
        return commons_images(query, timeout, user_agent)
    if source == "openverse":
        return openverse_images(query, timeout, user_agent)
    if source == "pexels":
        return pexels_images(query, timeout, user_agent, pexels_key)
    if source == "flickr":
        return flickr_images(query, timeout, user_agent, flickr_key)
    raise DownloadError(f"Fuente de imágenes no compatible: {source}")


def slugify(value: str) -> str:
    normalized = unicodedata.normalize("NFKD", value)
    ascii_value = normalized.encode("ascii", "ignore").decode("ascii")
    return re.sub(r"[^a-zA-Z0-9]+", "-", ascii_value).strip("-").lower() or "sitio"


def site_key(target: dict[str, Any]) -> str:
    return "|".join((
        str(target.get("ciudad", "")).casefold(),
        str(target.get("punto", "")).casefold(),
        str(target.get("paradaId") or ""),
    ))


def load_previous_photos(catalog_path: Path) -> dict[str, list[dict[str, Any]]]:
    if not catalog_path.exists():
        return {}
    try:
        catalog = json.loads(catalog_path.read_text(encoding="utf-8"))
    except (OSError, json.JSONDecodeError) as error:
        raise DownloadError(f"No se pudo leer el catálogo anterior {catalog_path}: {error}") from error

    previous: dict[str, list[dict[str, Any]]] = {}
    for target in catalog.get("sitiosConFotos", []):
        if isinstance(target, dict) and isinstance(target.get("fotos"), list):
            previous[site_key(target)] = target["fotos"]
    return previous


def existing_photos(
    target: dict[str, Any],
    output_dir: Path,
) -> list[dict[str, Any]]:
    root = output_dir.resolve()
    photos: list[dict[str, Any]] = []
    seen_urls: set[str] = set()
    seen_details: set[str] = set()
    for photo in target.get("fotos", []):
        if not isinstance(photo, dict) or not photo.get("archivo"):
            continue
        try:
            path = (output_dir / photo["archivo"]).resolve()
            path.relative_to(root)
        except (OSError, TypeError, ValueError):
            continue
        url_key, details_key = photo_identity(photo)
        if (
            not path.is_file()
            or path.stat().st_size == 0
            or (url_key and url_key in seen_urls)
            or (details_key and details_key in seen_details)
        ):
            continue
        if url_key:
            seen_urls.add(url_key)
        if details_key:
            seen_details.add(details_key)
        photos.append(photo)
    return photos


def photo_identity(photo: dict[str, Any]) -> tuple[str, str]:
    url = str(photo.get("urlMiniatura") or photo.get("url") or "")
    parsed = urlsplit(url)
    normalized_url = urlunsplit((parsed.scheme, parsed.netloc, parsed.path, "", ""))
    title = str(photo.get("titulo", "")).strip().casefold()
    creator = str(photo.get("autor", "")).strip().casefold()
    return normalized_url.casefold(), f"{title}|{creator}" if title and creator else ""


def image_extension(photo: dict[str, Any]) -> str:
    for image_url in (photo.get("urlMiniatura"), photo.get("url")):
        suffix = Path(urlparse(str(image_url or "")).path).suffix.lower()
        if suffix in {".jpg", ".jpeg", ".png", ".webp"}:
            return suffix
    mime = str(photo.get("tipoMime", "")).lower()
    if mime in {"jpg", "jpeg"}:
        return ".jpg"
    if mime == "png":
        return ".png"
    if mime == "webp":
        return ".webp"
    try:
        return {
            "image/jpeg": ".jpg",
            "image/png": ".png",
            "image/webp": ".webp",
        }[mime]
    except KeyError as error:
        raise DownloadError(f"Formato de imagen no compatible: {mime or 'desconocido'}") from error


def image_mime(content: bytes) -> str:
    if content.startswith(b"\xff\xd8\xff"):
        return "image/jpeg"
    if content.startswith(b"\x89PNG\r\n\x1a\n"):
        return "image/png"
    if content[:4] == b"RIFF" and content[8:12] == b"WEBP":
        return "image/webp"
    raise DownloadError("El recurso descargado no contiene una imagen JPEG, PNG o WebP válida.")


def download_image(
    photo: dict[str, Any],
    destination: Path,
    timeout: int,
    user_agent: str,
) -> None:
    parsed_url = urlparse(photo["urlMiniatura"])
    validate_public_https_url(photo["urlMiniatura"])
    provider = photo.get("proveedor")
    allowed_hosts = DOWNLOAD_HOSTS.get(provider)
    if allowed_hosts and parsed_url.hostname not in allowed_hosts:
        raise DownloadError(f"La URL no pertenece a un servidor permitido para {provider}.")
    request = Request(photo["urlMiniatura"], headers={"User-Agent": user_agent})
    try:
        with build_opener(PublicHttpsRedirectHandler()).open(request, timeout=timeout) as response:
            content = response.read(MAX_IMAGE_BYTES + 1)
    except (HTTPError, URLError, TimeoutError) as error:
        raise DownloadError(f"No se pudo descargar {photo['urlMiniatura']}: {error}") from error

    if len(content) > MAX_IMAGE_BYTES:
        raise DownloadError(f"La imagen supera el límite de {MAX_IMAGE_BYTES // (1024 * 1024)} MB.")
    photo["tipoMime"] = image_mime(content)
    destination.write_bytes(content)


def download_site_photos(
    target: dict[str, Any],
    output_dir: Path,
    photos_per_site: int,
    timeout: int,
    user_agent: str,
    sources: list[str] | None = None,
    pexels_key: str = "",
    flickr_key: str = "",
) -> list[str]:
    terms = [target["punto"], target["ciudad"], target["pais"]]
    full_query = " ".join(term for term in terms if term).strip()
    target["consultaFotos"] = full_query
    city_query = " ".join(term for term in (target["punto"], target["ciudad"]) if term).strip()
    queries = list(dict.fromkeys((full_query, city_query, target["punto"])))
    photos = existing_photos(target, output_dir)
    target["fotos"] = photos
    if len(photos) >= photos_per_site:
        return []

    providers = sources or ["commons", "openverse"]
    site_dir = output_dir / "fotos" / slugify(target["ciudad"]) / slugify(target["punto"])
    site_dir.mkdir(parents=True, exist_ok=True)
    source_errors: list[str] = []
    existing_identities = [photo_identity(photo) for photo in photos]
    for provider in providers:
        if len(photos) >= photos_per_site:
            break
        provider_failed = False
        for query in queries:
            if not query or len(photos) >= photos_per_site:
                continue
            try:
                candidates = search_source(
                    provider,
                    query,
                    timeout,
                    user_agent,
                    pexels_key,
                    flickr_key,
                )
            except DownloadError as error:
                source_errors.append(f"{provider}: {error}")
                provider_failed = True
                break

            for image in candidates:
                identity = photo_identity(image)
                is_duplicate = any(
                    (identity[0] and identity[0] == existing[0])
                    or (identity[1] and identity[1] == existing[1])
                    for existing in existing_identities
                )
                if is_duplicate or len(photos) >= photos_per_site:
                    continue
                index = len(photos) + 1
                filename = (
                    f"{index:02d}-{provider}-{slugify(image['titulo'])}"
                )
                try:
                    filename += image_extension(image)
                except DownloadError as error:
                    source_errors.append(f"{provider}: {error}")
                    continue
                image_path = site_dir / filename
                try:
                    download_image(image, image_path, timeout, user_agent)
                except DownloadError as error:
                    source_errors.append(f"{provider}: {error}")
                    continue
                image["archivo"] = str(image_path.relative_to(output_dir))
                photos.append(image)
                existing_identities.append(identity)
        if provider_failed:
            continue

    target["fotos"] = photos
    target["erroresFuentes"] = source_errors
    errors: list[str] = []
    if len(photos) < photos_per_site:
        errors.append(
            f"{target['ciudad']} - {target['punto']}: se descargaron {len(photos)} "
            f"de {photos_per_site} fotos solicitadas."
        )
    return errors


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(
        description="Exporta el catálogo del API y completa fotos usando varias fuentes."
    )
    parser.add_argument(
        "--api",
        default="http://localhost:8080/api",
        help="URL base del API (por defecto: http://localhost:8080/api).",
    )
    parser.add_argument(
        "--salida",
        type=Path,
        default=Path(__file__).resolve().parent / "catalogo_descargado",
        help="Carpeta destino (por defecto: catalogo_descargado).",
    )
    parser.add_argument(
        "--fotos-por-sitio",
        type=int,
        default=8,
        help="Cantidad mínima de fotos por ciudad o parada (mínimo 8; por defecto: 8).",
    )
    parser.add_argument(
        "--timeout",
        type=int,
        default=30,
        help="Tiempo máximo en segundos para cada solicitud.",
    )
    parser.add_argument(
        "--user-agent",
        default="RutasTuristicasCatalogDownloader/1.0 (Python urllib)",
        help="User-Agent enviado a la API y a los proveedores de imágenes.",
    )
    parser.add_argument(
        "--fuentes",
        default="commons,openverse,pexels",
        help="Fuentes en orden: commons,openverse,pexels; flickr es opcional y requiere revisar sus términos.",
    )
    args = parser.parse_args()
    if args.fotos_por_sitio < 8:
        parser.error("--fotos-por-sitio debe ser al menos 8.")
    if args.timeout < 1:
        parser.error("--timeout debe ser mayor que cero.")
    return args


def main() -> int:
    args = parse_args()
    pexels_key = os.environ.get("PEXELS_API_KEY", "").strip()
    flickr_key = os.environ.get("FLICKR_API_KEY", "").strip()
    try:
        sources, skipped_sources = available_sources(
            [source.strip().lower() for source in args.fuentes.split(",") if source.strip()],
            pexels_key,
            flickr_key,
        )
    except DownloadError as error:
        print(f"Configuración de fuentes inválida: {error}", file=sys.stderr)
        return 2
    if not sources:
        print("No hay fuentes de imágenes configuradas.", file=sys.stderr)
        return 2
    for message in skipped_sources:
        print(f"Aviso: {message}", file=sys.stderr)

    catalog_path = args.salida / "catalogo.json"
    try:
        catalog, photo_targets = fetch_catalog(
            args.api,
            args.timeout,
            args.user_agent,
        )
        previous_photos = load_previous_photos(catalog_path)
    except DownloadError as error:
        print(f"Error al descargar el catálogo: {error}", file=sys.stderr)
        return 1

    args.salida.mkdir(parents=True, exist_ok=True)
    errors: list[str] = []
    for index, target in enumerate(photo_targets, start=1):
        target["fotos"] = previous_photos.get(site_key(target), [])
        print(f"[{index}/{len(photo_targets)}] Fotos: {target['ciudad']} — {target['punto']}")
        try:
            errors.extend(download_site_photos(
                target,
                args.salida,
                args.fotos_por_sitio,
                args.timeout,
                args.user_agent,
                sources,
                pexels_key,
                flickr_key,
            ))
        except DownloadError as error:
            errors.append(f"{target['ciudad']} - {target['punto']}: {error}")

    catalog["sitiosConFotos"] = photo_targets
    catalog["fuentesFotos"] = sources
    catalog_path.write_text(
        json.dumps(catalog, ensure_ascii=False, indent=2),
        encoding="utf-8",
    )
    print(f"Catálogo guardado en: {catalog_path.resolve()}")
    photo_counts = Counter(
        photo.get("fuente", "Fuente desconocida")
        for target in photo_targets
        for photo in target.get("fotos", [])
    )
    if photo_counts:
        print("Fotos descargadas por fuente:")
        for source, count in sorted(photo_counts.items()):
            print(f"- {source}: {count}")

    if errors:
        print("Descarga incompleta; revisa estos avisos:", file=sys.stderr)
        for error in errors:
            print(f"- {error}", file=sys.stderr)
        return 1

    print(f"Fotos descargadas correctamente para {len(photo_targets)} sitios.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
