(function () {
  "use strict";

  angular.module("rutasApp").factory("nearbyPlacesService", ["$http", "$q", function ($http, $q) {
    var restaurantCache = {};

    return {
      getRestaurants: function (latitude, longitude) {
        var cacheKey = latitude.toFixed(4) + "," + longitude.toFixed(4);
        if (Object.prototype.hasOwnProperty.call(restaurantCache, cacheKey)) {
          return $q.when(restaurantCache[cacheKey]);
        }

        var latitudeOffset = 0.025;
        var longitudeOffset = latitudeOffset / Math.cos(latitude * Math.PI / 180);
        var bounds = [
          longitude - longitudeOffset,
          latitude - latitudeOffset,
          longitude + longitudeOffset,
          latitude + latitudeOffset
        ].join(",");

        var request = $http.get("https://photon.komoot.io/api/", {
          params: {
            q: "restaurant",
            lat: latitude,
            lon: longitude,
            limit: 40,
            bbox: bounds
          }
        }).then(function (response) {
          var features = response.data && response.data.features || [];
          var places = features.map(function (feature) {
            return normalizeRestaurant(feature, latitude, longitude);
          }).filter(function (place) {
            return place && place.distanceMeters <= 3000;
          }).sort(function (first, second) {
            return first.distanceMeters - second.distanceMeters;
          }).slice(0, 8);

          restaurantCache[cacheKey] = places;
          return places;
        });
        restaurantCache[cacheKey] = request;
        return request.catch(function (error) {
          delete restaurantCache[cacheKey];
          return $q.reject(error);
        });
      },

      getDrivingRoute: function (origin, destination) {
        var coordinates = [
          origin[1] + "," + origin[0],
          destination[1] + "," + destination[0]
        ].join(";");

        return $http.get("https://router.project-osrm.org/route/v1/driving/" + coordinates, {
          params: {
            overview: "full",
            geometries: "geojson",
            steps: false
          }
        }).then(function (response) {
          var data = response.data || {};
          var route = data.routes && data.routes[0];
          var waypoints = data.waypoints || [];
          if (data.code !== "Ok" || !route || !route.geometry ||
              !route.geometry.coordinates || waypoints.length !== 2) {
            throw new Error("No se encontró un trazado vial para estos puntos.");
          }

          var originSnap = Number(waypoints[0].distance);
          var destinationSnap = Number(waypoints[1].distance);
          if (!Number.isFinite(originSnap) || !Number.isFinite(destinationSnap) ||
              originSnap > 500 || destinationSnap > 500) {
            throw new Error("La carretera más cercana está demasiado lejos para confirmar el trazado.");
          }
          if (!Number.isFinite(route.distance) || route.distance <= 0 ||
              !Number.isFinite(route.duration) || route.duration <= 0) {
            throw new Error("No se encontró un recorrido vial utilizable entre estos puntos.");
          }

          return {
            coordinates: route.geometry.coordinates.map(function (point) {
              return [point[1], point[0]];
            }),
            distanceMeters: route.distance,
            durationSeconds: route.duration
          };
        });
      }
    };

    function normalizeRestaurant(feature, centerLatitude, centerLongitude) {
      var properties = feature && feature.properties;
      var coordinates = feature && feature.geometry && feature.geometry.coordinates;
      if (!properties || properties.osm_key !== "amenity" ||
          properties.osm_value !== "restaurant" || !coordinates || coordinates.length < 2) return null;

      var name = String(properties.name || "").trim();
      if (!name || /^(restaurant|restaurante|restaurante tipico|restaurante típico)$/i.test(name)) {
        return null;
      }

      var latitude = Number(coordinates[1]);
      var longitude = Number(coordinates[0]);
      if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) return null;

      var osmType = {
        N: "node",
        W: "way",
        R: "relation"
      }[properties.osm_type];
      if (!osmType || !properties.osm_id) return null;

      var address = [properties.street, properties.city || properties.locality]
        .filter(Boolean).join(", ");
      var cuisine = properties.cuisine || properties.extra && properties.extra.cuisine || "";

      return {
        id: properties.osm_type + properties.osm_id,
        name: name,
        latitude: latitude,
        longitude: longitude,
        address: address,
        cuisine: cuisine,
        distanceMeters: distanceBetween(
          latitude, longitude, centerLatitude, centerLongitude
        ),
        sourceUrl: "https://www.openstreetmap.org/" + osmType + "/" + properties.osm_id
      };
    }

    function distanceBetween(firstLatitude, firstLongitude, secondLatitude, secondLongitude) {
      var radians = Math.PI / 180;
      var latitudeDifference = (secondLatitude - firstLatitude) * radians;
      var longitudeDifference = (secondLongitude - firstLongitude) * radians;
      var value = Math.sin(latitudeDifference / 2) * Math.sin(latitudeDifference / 2) +
        Math.cos(firstLatitude * radians) * Math.cos(secondLatitude * radians) *
        Math.sin(longitudeDifference / 2) * Math.sin(longitudeDifference / 2);
      return 6371000 * 2 * Math.atan2(Math.sqrt(value), Math.sqrt(1 - value));
    }
  }]);
})();
