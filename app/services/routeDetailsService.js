(function () {
  "use strict";

  var detailsByPlace = {
    "bahia malaga": {
      activities: [
        "Observar ballenas en temporada, con operador autorizado.",
        "Explorar esteros, manglares y playas en lancha.",
        "Recorrer senderos costeros con guía local."
      ],
      minimum: 220000, maximum: 450000, currency: "COP"
    },
    "balneario hurtado": {
      activities: [
        "Disfrutar el río Guatapurí en zonas habilitadas.",
        "Caminar por el balneario y sus alrededores.",
        "Probar comida típica vallenata en negocios locales."
      ],
      minimum: 30000, maximum: 90000, currency: "COP"
    },
    "barrio san antonio": {
      activities: [
        "Hacer un recorrido a pie por calles y arquitectura tradicional.",
        "Visitar talleres, cafés y espacios culturales.",
        "Contemplar Cali desde los miradores del barrio."
      ],
      minimum: 35000, maximum: 130000, currency: "COP"
    },
    "bioparque los ocarros": {
      activities: [
        "Recorrer senderos para conocer fauna y flora de la Orinoquía.",
        "Participar en actividades de interpretación ambiental.",
        "Visitar espacios educativos y de conservación."
      ],
      minimum: 60000, maximum: 150000, currency: "COP"
    },
    "cabo de la vela": {
      activities: [
        "Visitar playas y miradores del desierto guajiro.",
        "Contemplar el atardecer desde el Pilón de Azúcar.",
        "Conocer expresiones Wayuu mediante experiencias comunitarias."
      ],
      minimum: 250000, maximum: 550000, currency: "COP"
    },
    "cano cristales": {
      activities: [
        "Caminar por los senderos y sectores autorizados del río.",
        "Observar la vegetación acuática y los paisajes de La Macarena.",
        "Visitar pozos únicamente cuando estén permitidos por el guía."
      ],
      minimum: 500000, maximum: 950000, currency: "COP"
    },
    "cascada fin del mundo": {
      activities: [
        "Hacer la caminata guiada por el bosque hasta la cascada.",
        "Explorar pozos y saltos habilitados según las condiciones del sitio.",
        "Observar el cañón y el paisaje amazónico desde los miradores."
      ],
      minimum: 80000, maximum: 180000, currency: "COP"
    },
    "cayo cangrejo": {
      activities: [
        "Navegar hasta el cayo en embarcación autorizada.",
        "Practicar careteo en áreas permitidas.",
        "Subir al mirador y observar el arrecife y el mar."
      ],
      minimum: 100000, maximum: 230000, currency: "COP"
    },
    "centro historico": {
      activities: [
        "Recorrer a pie plazas, calles coloniales y murallas.",
        "Visitar museos y espacios patrimoniales.",
        "Disfrutar la gastronomía local y el atardecer en las murallas."
      ],
      minimum: 60000, maximum: 180000, currency: "COP"
    },
    "comuna 13": {
      activities: [
        "Hacer un recorrido guiado por murales e historias del barrio.",
        "Conocer las escaleras eléctricas y sus miradores.",
        "Disfrutar presentaciones de música y baile locales."
      ],
      minimum: 45000, maximum: 140000, currency: "COP"
    },
    "embarcadero torre eiffel": {
      activities: [
        "Iniciar un paseo en barco por el río Sena.",
        "Observar los monumentos de París desde el agua.",
        "Tomar fotografías del recorrido y sus puentes."
      ],
      minimum: 18, maximum: 35, currency: "EUR"
    },
    "isla de la cite notre dame": {
      activities: [
        "Caminar por la Île de la Cité y sus riberas.",
        "Conocer el exterior de Notre-Dame y su entorno histórico.",
        "Combinar el paseo a pie con el crucero por el Sena."
      ],
      minimum: 18, maximum: 35, currency: "EUR"
    },
    "isla gorgona": {
      activities: [
        "Realizar caminatas interpretativas con guía autorizado.",
        "Observar fauna y ecosistemas de la isla.",
        "Practicar careteo o buceo solo con operador y permisos vigentes."
      ],
      minimum: 500000, maximum: 1000000, currency: "COP"
    },
    "johnny cay": {
      activities: [
        "Navegar desde San Andrés hasta la isla.",
        "Disfrutar la playa y nadar en sectores habilitados.",
        "Probar cocina isleña y observar el arrecife."
      ],
      minimum: 90000, maximum: 180000, currency: "COP"
    },
    "lagos de tarapoto": {
      activities: [
        "Explorar los lagos en canoa o lancha con guía comunitario.",
        "Observar aves, delfines y otros animales a distancia responsable.",
        "Conocer el paisaje de inundación y la vida local de Puerto Nariño."
      ],
      minimum: 120000, maximum: 300000, currency: "COP"
    },
    "manglar old point": {
      activities: [
        "Recorrer el manglar por senderos interpretativos.",
        "Observar aves y ecosistemas de la bahía Hooker.",
        "Explorar canales en kayak cuando haya servicio y condiciones seguras."
      ],
      minimum: 30000, maximum: 80000, currency: "COP"
    },
    "monserrate": {
      activities: [
        "Subir en teleférico o funicular y visitar el santuario.",
        "Disfrutar los miradores sobre Bogotá.",
        "Recorrer el sendero peatonal solo cuando esté abierto."
      ],
      minimum: 35000, maximum: 95000, currency: "COP"
    },
    "muelle del museo de orsay": {
      activities: [
        "Tomar el crucero por el Sena desde el muelle.",
        "Observar el Museo de Orsay y otros monumentos desde el río.",
        "Continuar a pie por las riberas y jardines cercanos."
      ],
      minimum: 18, maximum: 35, currency: "EUR"
    },
    "parque la iguana": {
      activities: [
        "Caminar o hacer ejercicio por las zonas verdes.",
        "Observar aves y paisaje de sabana.",
        "Disfrutar un descanso al aire libre respetando las áreas naturales."
      ],
      minimum: 20000, maximum: 80000, currency: "COP"
    },
    "parque santander": {
      activities: [
        "Recorrer la plaza central y visitar la catedral.",
        "Observar el regreso de las loras al atardecer desde un punto seguro.",
        "Conocer artesanías y sabores locales en el centro de Leticia."
      ],
      minimum: 20000, maximum: 75000, currency: "COP"
    },
    "parque tayrona": {
      activities: [
        "Hacer caminatas por senderos señalizados y autorizados.",
        "Visitar playas habilitadas y seguir las indicaciones de seguridad.",
        "Observar fauna y ecosistemas con guía local."
      ],
      minimum: 120000, maximum: 280000, currency: "COP"
    },
    "parque utria": {
      activities: [
        "Navegar por manglares y ensenadas con guía local.",
        "Avistar ballenas en temporada desde una embarcación autorizada.",
        "Recorrer senderos interpretativos cuando estén habilitados."
      ],
      minimum: 180000, maximum: 450000, currency: "COP"
    },
    "plaza mayor": {
      activities: [
        "Caminar por la plaza y las calles de arquitectura colonial.",
        "Visitar museos, talleres artesanales y tiendas locales.",
        "Probar productos regionales en cafés y restaurantes."
      ],
      minimum: 25000, maximum: 100000, currency: "COP"
    },
    "puerta de orion": {
      activities: [
        "Llegar a la formación rocosa en caminata guiada.",
        "Conocer la geología y las historias locales del paisaje.",
        "Fotografiar el arco y los alrededores sin salir de las zonas permitidas."
      ],
      minimum: 50000, maximum: 150000, currency: "COP"
    },
    "rio bita": {
      activities: [
        "Explorar el río en lancha o canoa con operador local.",
        "Observar aves y fauna de sabana desde una distancia responsable.",
        "Realizar pesca recreativa solo donde esté permitida."
      ],
      minimum: 180000, maximum: 450000, currency: "COP"
    },
    "valle de cocora": {
      activities: [
        "Caminar por senderos y miradores del valle.",
        "Observar las palmas de cera y el bosque de niebla.",
        "Elegir cabalgata únicamente con operadores locales habilitados."
      ],
      minimum: 50000, maximum: 160000, currency: "COP"
    },
    "west view": {
      activities: [
        "Nadar en la piscina natural cuando las condiciones lo permitan.",
        "Practicar careteo o buceo con equipo y operador autorizado.",
        "Disfrutar el paisaje costero desde las plataformas habilitadas."
      ],
      minimum: 30000, maximum: 100000, currency: "COP"
    }
  };

  angular.module("rutasApp").factory("routeDetailsService", function () {
    function normalize(value) {
      return String(value || "").toLocaleLowerCase().normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/[^a-z0-9]+/g, " ").trim();
    }

    return {
      getForStop: function (stop) {
        var placeName = normalize(stop && stop.nombre);
        var routeName = normalize(stop && stop.ruta && stop.ruta.nombre);
        var details = detailsByPlace[placeName];

        if (details) return details;
        if (placeName.indexOf("notre dame") !== -1) return detailsByPlace["isla de la cite notre dame"];
        if (routeName.indexOf("sena") !== -1) return detailsByPlace["embarcadero torre eiffel"];
        return null;
      }
    };
  });
})();
