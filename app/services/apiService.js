(function () {
  "use strict";

  angular.module("rutasApp").factory("apiService", ["$http", "$q", function ($http, $q) {
    var baseUrl = (window.RUTAS_API_URL || "http://localhost:8080/api").replace(/\/$/, "");
    var staticBaseUrl = baseUrl.replace(/\/api$/i, "");
    var photoCatalogUrl = window.RUTAS_PHOTO_CATALOG_URL ||
      staticBaseUrl + "/data/catalogo_fotos.json";
    var imageCache = {};

    return {
      getPhotoCatalog: function () {
        return $http.get(photoCatalogUrl).then(function (response) {
          return response.data;
        });
      },
      getCatalogImageUrl: function (imageUrl) {
        if (typeof imageUrl !== "string" || !imageUrl.trim()) return "";
        if (/^https?:\/\//i.test(imageUrl)) return imageUrl;
        return staticBaseUrl + (imageUrl.charAt(0) === "/" ? imageUrl : "/" + imageUrl);
      },
      getStops: function () {
        return $http.get(baseUrl + "/paradas/").then(function (response) {
          return asList(response.data, ["paradas", "content", "data"]);
        });
      },
      getLanguages: function () {
        return $http.get(baseUrl + "/idiomas").then(function (response) {
          return asList(response.data, ["idiomas", "languages", "content", "data", "idiomasDisponibles"]);
        });
      },
      getRoutes: function (region) {
        return $http.get(baseUrl + "/rutas", {
          params: region ? { region: region } : {}
        }).then(function (response) {
          return asList(response.data, ["rutas", "content", "data"]);
        });
      },
      getRoutesByCity: function (cityId) {
        return $http.get(baseUrl + "/rutas/ciudad/" + encodeURIComponent(cityId))
          .then(function (response) {
            return asList(response.data, ["rutas", "content", "data"]);
          });
      },
      getCities: function () {
        return $http.get(baseUrl + "/ciudades/").then(function (response) {
          return asList(response.data, ["ciudades", "content", "data"]);
        });
      },
      getRouteTypes: function () {
        return $http.get(baseUrl + "/tipos/").then(function (response) {
          return asList(response.data, ["tipos", "content", "data"]);
        });
      },
      saveRoute: function (route, routeId) {
        if (routeId !== null && routeId !== undefined) {
          var payload = {};
          Object.keys(route).forEach(function (key) {
            payload[key] = route[key];
          });
          payload.id = Number(routeId);
          return $http.put(baseUrl + "/rutas/", payload);
        }
        return $http.post(baseUrl + "/rutas/", route);
      },
      deleteRoute: function (routeId) {
        return $http.delete(baseUrl + "/rutas/" + encodeURIComponent(routeId));
      },
      getStopsByRoute: function (routeId) {
        return $http.get(baseUrl + "/paradas/ruta/" + encodeURIComponent(routeId))
          .then(function (response) {
            return asList(response.data, ["paradas", "content", "data"]);
          });
      },
      saveStop: function (stop, stopId) {
        if (stopId !== null && stopId !== undefined) {
          var payload = {};
          Object.keys(stop).forEach(function (key) {
            payload[key] = stop[key];
          });
          payload.id = Number(stopId);
          return $http.put(baseUrl + "/paradas/", payload);
        }
        return $http.post(baseUrl + "/paradas/", stop);
      },
      deleteStop: function (stopId) {
        return $http.delete(baseUrl + "/paradas/" + encodeURIComponent(stopId));
      },
      getReviews: function (stopId) {
        return $http.get(baseUrl + "/paradas/" + encodeURIComponent(stopId) + "/resenas")
          .then(function (response) {
            return asList(response.data, ["resenas", "reviews", "content", "data"]);
          });
      },
      createReview: function (stopId, review) {
        var form = new FormData();
        form.append("calificacion", String(review.calificacion));
        form.append("comentario", review.comentario);
        return $http.post(
          baseUrl + "/paradas/" + encodeURIComponent(stopId) + "/resenas",
          form,
          {
            transformRequest: angular.identity,
            headers: { "Content-Type": undefined }
          }
        );
      },
      getReviewPhotoUrl: function (reviewId, fileName) {
        return baseUrl + "/resenas/" + encodeURIComponent(reviewId) +
          "/fotos/" + encodeURIComponent(fileName);
      },
      searchCommonsImages: function (query) {
        var cacheKey = query.toLocaleLowerCase();
        if (Object.prototype.hasOwnProperty.call(imageCache, cacheKey)) {
          return $q.when(imageCache[cacheKey]);
        }

        return $http.get("https://commons.wikimedia.org/w/api.php", {
          params: {
            action: "query",
            generator: "search",
            gsrsearch: query,
            gsrnamespace: 6,
            gsrlimit: 12,
            prop: "imageinfo",
            iiprop: "url",
            iiurlwidth: 1000,
            format: "json",
            origin: "*"
          }
        }).then(function (response) {
          var pages = response.data && response.data.query && response.data.query.pages;
          var result = pages ? Object.keys(pages).map(function (key) {
            var page = pages[key];
            var imageInfo = page && page.imageinfo && page.imageinfo[0];
            if (!imageInfo || !imageInfo.mime || imageInfo.mime.indexOf("image/") !== 0 ||
                !imageInfo.descriptionurl ||
                !(imageInfo.thumburl || imageInfo.url)) return null;
            return {
              url: imageInfo.thumburl || imageInfo.url,
              page: imageInfo.descriptionurl || "",
              title: page.title
            };
          }).filter(Boolean) : [];
          imageCache[cacheKey] = result;
          return result;
        });
      }
    };
  }]);

  function asList(data, properties) {
    if (Array.isArray(data)) return data;
    if (!data || typeof data !== "object") return [];

    for (var index = 0; index < properties.length; index += 1) {
      if (Array.isArray(data[properties[index]])) return data[properties[index]];
    }

    return Object.keys(data).map(function (key) {
      return { codigo: key, nombre: data[key] };
    });
  }
})();
