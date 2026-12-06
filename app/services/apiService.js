(function () {
  "use strict";

  angular.module("rutasApp").factory("apiService", ["$http", "$q", function ($http, $q) {
    var baseUrl = (window.RUTAS_API_URL || "http://localhost:8080/api").replace(/\/$/, "");
    var imageCache = {};

    return {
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
      searchCommonsImage: function (query) {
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
            gsrlimit: 1,
            prop: "imageinfo",
            iiprop: "url",
            iiurlwidth: 900,
            format: "json",
            origin: "*"
          }
        }).then(function (response) {
          var pages = response.data && response.data.query && response.data.query.pages;
          var page = pages && Object.keys(pages).map(function (key) {
            return pages[key];
          })[0];
          var imageInfo = page && page.imageinfo && page.imageinfo[0];
          var result = imageInfo && (imageInfo.thumburl || imageInfo.url)
            ? {
              url: imageInfo.thumburl || imageInfo.url,
              page: imageInfo.descriptionurl || "",
              title: page.title
            }
            : null;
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
