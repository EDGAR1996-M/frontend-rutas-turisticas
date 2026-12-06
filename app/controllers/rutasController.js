(function () {
  "use strict";

  var languageNames = {
    es: "Español",
    en: "English",
    fr: "Français",
    pt: "Português",
    ar: "العربية",
    zh: "中文",
    hi: "हिन्दी",
    sw: "Kiswahili"
  };

  var imageCatalog = {
    amazonía: [
      "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1433086966358-54859d0ed716?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=900&q=80"
    ],
    andina: [
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=900&q=80"
    ],
    caribe: [
      "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1509316785289-025f5b846b35?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=900&q=80"
    ],
    insular: [
      "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=900&q=80"
    ],
    orinoquía: [
      "https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1509316785289-025f5b846b35?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=900&q=80"
    ],
    pacífica: [
      "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1433086966358-54859d0ed716?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=900&q=80"
    ],
    default: [
      "https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1509316785289-025f5b846b35?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=900&q=80"
    ]
  };

  var messages = {
    es: {
      brand: "Rutas Turísticas", language: "Idioma", eyebrow: "Descubre Colombia",
      menuLabel: "Menú principal", navHome: "Inicio", navExplore: "Explorar",
      navMap: "Mapa", navStories: "Descripciones", navPlaces: "Lugares",
      activitiesTitle: "Actividades sugeridas", costTitle: "Estimado por grupo",
      individualPackage: "Individual · 1 persona", familyPackage: "Familiar · 4 personas",
      businessPackage: "Empresarial · 10 personas",
      costIncludes: "Estimación de actividades, entradas, guía y transporte local cuando aplique.",
      costExcludes: "No incluye vuelos ni traslados entre ciudades, alojamiento ni comidas.",
      estimateDisclaimer: "Valores orientativos, no son cotización. Confirma tarifas, temporada, permisos y disponibilidad con el operador. Los totales familiar y empresarial multiplican el rango individual por el tamaño del grupo.",
      title: "Lugares para recordar", subtitle: "Explora destinos, culturas y paisajes de todas las regiones de Colombia.",
      searchLabel: "Buscar destinos", searchPlaceholder: "Buscar por lugar, ruta o región",
      regionLabel: "Filtrar por región", allRegions: "Todas las regiones",
      mapTitle: "Mapa de destinos", mapHint: "Selecciona un marcador para ver el lugar",
      mapHelp: "Los marcadores se muestran cuando la parada incluye coordenadas válidas.",
      stopsTitle: "Paradas turísticas", places: "lugares", loading: "Cargando destinos...",
      empty: "No hay destinos que coincidan con la búsqueda.",
      storyEyebrow: "Relatos de viaje", storiesTitle: "Historias y descripciones",
      moreStories: "Explora otros sitios", openStory: "Abrir historia",
      photoCredit: "Ver foto y licencia en Wikimedia Commons",
      photoReference: "Imagen representativa",
      imageSearchError: "No se pudieron consultar algunas fotos; se mantienen imágenes representativas.",
      regionUnknown: "Región no especificada", minutes: "min", route: "Ruta",
      routeUnknown: "Ruta no especificada", viewMap: "Ver en el mapa"
    },
    en: {
      brand: "Tourist Routes", language: "Language", eyebrow: "Discover Colombia",
      menuLabel: "Main menu", navHome: "Home", navExplore: "Explore",
      navMap: "Map", navStories: "Descriptions", navPlaces: "Places",
      activitiesTitle: "Suggested activities", costTitle: "Estimated group cost",
      individualPackage: "Individual · 1 person", familyPackage: "Family · 4 people",
      businessPackage: "Business · 10 people",
      costIncludes: "Estimated activities, admission, guide and local transport where applicable.",
      costExcludes: "Excludes flights and intercity transport, accommodation and meals.",
      estimateDisclaimer: "Indicative estimates, not a quote. Confirm prices, season, permits and availability with the operator. Family and business totals multiply the individual range by group size.",
      title: "Places to remember", subtitle: "Explore destinations, cultures and landscapes across Colombia.",
      searchLabel: "Search destinations", searchPlaceholder: "Search by place, route or region",
      regionLabel: "Filter by region", allRegions: "All regions",
      mapTitle: "Destination map", mapHint: "Select a marker to see the place",
      mapHelp: "Markers appear when a stop has valid coordinates.",
      stopsTitle: "Tourist spots", places: "places", loading: "Loading destinations...",
      empty: "No destinations match your search.",
      storyEyebrow: "Travel stories", storiesTitle: "Stories and descriptions",
      moreStories: "Explore other places", openStory: "Open story",
      photoCredit: "View photo and license on Wikimedia Commons",
      photoReference: "Representative image",
      imageSearchError: "Some photos could not be retrieved; representative images are shown instead.",
      regionUnknown: "Region not specified", minutes: "min", route: "Route",
      routeUnknown: "Route not specified", viewMap: "View on map"
    },
    fr: {
      brand: "Routes touristiques", language: "Langue", eyebrow: "Découvrez la Colombie",
      menuLabel: "Menu principal", navHome: "Accueil", navExplore: "Explorer",
      navMap: "Carte", navStories: "Descriptions", navPlaces: "Lieux",
      activitiesTitle: "Activités suggérées", costTitle: "Estimation par groupe",
      individualPackage: "Individuel · 1 personne", familyPackage: "Famille · 4 personnes",
      businessPackage: "Entreprise · 10 personnes",
      costIncludes: "Estimation des activités, entrées, guide et transport local si nécessaire.",
      costExcludes: "Hors vols et transports interurbains, hébergement et repas.",
      estimateDisclaimer: "Estimations indicatives, sans valeur de devis. Vérifiez tarifs, saison, autorisations et disponibilités auprès de l'opérateur. Les totaux famille et entreprise multiplient le tarif individuel par le nombre de personnes.",
      title: "Des lieux inoubliables", subtitle: "Explorez les destinations, cultures et paysages de la Colombie.",
      searchLabel: "Rechercher des destinations", searchPlaceholder: "Rechercher un lieu, un itinéraire ou une région",
      regionLabel: "Filtrer par région", allRegions: "Toutes les régions",
      mapTitle: "Carte des destinations", mapHint: "Sélectionnez un marqueur pour voir le lieu",
      mapHelp: "Les marqueurs s'affichent lorsque l'étape possède des coordonnées valides.",
      stopsTitle: "Sites touristiques", places: "lieux", loading: "Chargement des destinations...",
      empty: "Aucune destination ne correspond à votre recherche.",
      storyEyebrow: "Récits de voyage", storiesTitle: "Histoires et descriptions",
      moreStories: "Découvrez d'autres lieux", openStory: "Ouvrir le récit",
      photoCredit: "Voir la photo et sa licence sur Wikimedia Commons",
      photoReference: "Image représentative",
      imageSearchError: "Certaines photos sont indisponibles ; des images représentatives sont affichées.",
      regionUnknown: "Région non précisée", minutes: "min", route: "Itinéraire",
      routeUnknown: "Itinéraire non précisé", viewMap: "Voir sur la carte"
    },
    pt: {
      brand: "Rotas turísticas", language: "Idioma", eyebrow: "Descubra a Colômbia",
      menuLabel: "Menu principal", navHome: "Início", navExplore: "Explorar",
      navMap: "Mapa", navStories: "Descrições", navPlaces: "Lugares",
      activitiesTitle: "Atividades sugeridas", costTitle: "Estimativa por grupo",
      individualPackage: "Individual · 1 pessoa", familyPackage: "Família · 4 pessoas",
      businessPackage: "Empresa · 10 pessoas",
      costIncludes: "Estimativa de atividades, ingressos, guia e transporte local quando aplicável.",
      costExcludes: "Não inclui voos e transporte entre cidades, hospedagem ou refeições.",
      estimateDisclaimer: "Valores indicativos, não são uma cotação. Confirme preços, temporada, permissões e disponibilidade com o operador. Os totais familiar e empresarial multiplicam a faixa individual pelo tamanho do grupo.",
      title: "Lugares inesquecíveis", subtitle: "Explore destinos, culturas e paisagens de toda a Colômbia.",
      searchLabel: "Buscar destinos", searchPlaceholder: "Buscar por lugar, rota ou região",
      regionLabel: "Filtrar por região", allRegions: "Todas as regiões",
      mapTitle: "Mapa de destinos", mapHint: "Selecione um marcador para ver o lugar",
      mapHelp: "Os marcadores aparecem quando a parada tem coordenadas válidas.",
      stopsTitle: "Pontos turísticos", places: "lugares", loading: "Carregando destinos...",
      empty: "Nenhum destino corresponde à busca.",
      storyEyebrow: "Relatos de viagem", storiesTitle: "Histórias e descrições",
      moreStories: "Explore outros lugares", openStory: "Abrir história",
      photoCredit: "Ver foto e licença no Wikimedia Commons",
      photoReference: "Imagem representativa",
      imageSearchError: "Algumas fotos não foram encontradas; imagens representativas são exibidas.",
      regionUnknown: "Região não informada", minutes: "min", route: "Rota",
      routeUnknown: "Rota não informada", viewMap: "Ver no mapa"
    },
    ar: {
      brand: "مسارات سياحية", language: "اللغة", eyebrow: "اكتشف كولومبيا",
      menuLabel: "القائمة الرئيسية", navHome: "الرئيسية", navExplore: "استكشف",
      navMap: "الخريطة", navStories: "الأوصاف", navPlaces: "الأماكن",
      activitiesTitle: "أنشطة مقترحة", costTitle: "التكلفة التقديرية للمجموعة",
      individualPackage: "فردي · شخص واحد", familyPackage: "عائلة · 4 أشخاص",
      businessPackage: "شركة · 10 أشخاص",
      costIncludes: "تقدير الأنشطة والتذاكر والمرشد والنقل المحلي عند الحاجة.",
      costExcludes: "لا يشمل الرحلات الجوية والنقل بين المدن والإقامة والوجبات.",
      estimateDisclaimer: "هذه تقديرات إرشادية وليست عرض سعر. تحقق من الأسعار والموسم والتصاريح والتوفر مع المنظم. إجمالي العائلة والشركة يضرب تقدير الفرد في عدد أفراد المجموعة.",
      title: "أماكن لا تُنسى", subtitle: "استكشف وجهات كولومبيا وثقافاتها ومناظرها الطبيعية.",
      searchLabel: "ابحث عن الوجهات", searchPlaceholder: "ابحث حسب المكان أو المسار أو المنطقة",
      regionLabel: "تصفية حسب المنطقة", allRegions: "كل المناطق",
      mapTitle: "خريطة الوجهات", mapHint: "اختر علامة لرؤية المكان",
      mapHelp: "تظهر العلامات عندما تحتوي المحطة على إحداثيات صحيحة.",
      stopsTitle: "المعالم السياحية", places: "أماكن", loading: "جارٍ تحميل الوجهات...",
      empty: "لا توجد وجهات تطابق البحث.",
      storyEyebrow: "حكايات السفر", storiesTitle: "قصص وأوصاف",
      moreStories: "اكتشف أماكن أخرى", openStory: "افتح القصة",
      photoCredit: "عرض الصورة والترخيص في ويكيميديا كومنز",
      photoReference: "صورة تمثيلية",
      imageSearchError: "تعذر جلب بعض الصور؛ تُعرض صور تمثيلية بدلاً منها.",
      regionUnknown: "المنطقة غير محددة", minutes: "دقيقة", route: "المسار",
      routeUnknown: "المسار غير محدد", viewMap: "عرض على الخريطة"
    },
    zh: {
      brand: "旅游路线", language: "语言", eyebrow: "探索哥伦比亚",
      menuLabel: "主菜单", navHome: "首页", navExplore: "探索",
      navMap: "地图", navStories: "介绍", navPlaces: "景点",
      activitiesTitle: "推荐活动", costTitle: "团队费用估算",
      individualPackage: "个人 · 1人", familyPackage: "家庭 · 4人",
      businessPackage: "企业 · 10人",
      costIncludes: "估算包含活动、门票、导游及适用的当地交通。",
      costExcludes: "不含机票、城际交通、住宿和餐食。",
      estimateDisclaimer: "此为参考估算，并非报价。请向运营方确认价格、季节、许可和名额。家庭和企业总价按人数乘以个人估算。",
      title: "难忘的目的地", subtitle: "探索哥伦比亚各地的目的地、文化和自然风光。",
      searchLabel: "搜索目的地", searchPlaceholder: "按地点、路线或地区搜索",
      regionLabel: "按地区筛选", allRegions: "所有地区",
      mapTitle: "目的地地图", mapHint: "选择标记查看地点",
      mapHelp: "站点包含有效坐标时会显示地图标记。",
      stopsTitle: "旅游景点", places: "个地点", loading: "正在加载目的地...",
      empty: "没有符合搜索条件的目的地。",
      storyEyebrow: "旅行故事", storiesTitle: "故事与介绍",
      moreStories: "探索其他地点", openStory: "打开故事",
      photoCredit: "在维基共享资源查看图片和许可",
      photoReference: "代表性图片",
      imageSearchError: "部分照片无法获取；已改用代表性图片。",
      regionUnknown: "未注明地区", minutes: "分钟", route: "路线",
      routeUnknown: "未注明路线", viewMap: "在地图上查看"
    },
    hi: {
      brand: "पर्यटन मार्ग", language: "भाषा", eyebrow: "कोलंबिया की खोज करें",
      menuLabel: "मुख्य मेनू", navHome: "होम", navExplore: "खोजें",
      navMap: "मानचित्र", navStories: "विवरण", navPlaces: "स्थान",
      activitiesTitle: "सुझाई गई गतिविधियाँ", costTitle: "समूह लागत का अनुमान",
      individualPackage: "व्यक्तिगत · 1 व्यक्ति", familyPackage: "परिवार · 4 लोग",
      businessPackage: "व्यवसाय · 10 लोग",
      costIncludes: "जहाँ लागू हो, गतिविधियों, प्रवेश, गाइड और स्थानीय परिवहन का अनुमान।",
      costExcludes: "हवाई यात्रा, शहरों के बीच परिवहन, आवास और भोजन शामिल नहीं हैं।",
      estimateDisclaimer: "ये अनुमान हैं, मूल्य-प्रस्ताव नहीं। ऑपरेटर से दरें, मौसम, अनुमति और उपलब्धता की पुष्टि करें। परिवार और व्यवसाय की कुल राशि समूह आकार से गुणा की गई व्यक्तिगत सीमा है।",
      title: "यादगार स्थान", subtitle: "कोलंबिया के गंतव्य, संस्कृतियाँ और प्राकृतिक दृश्य देखें।",
      searchLabel: "गंतव्य खोजें", searchPlaceholder: "स्थान, मार्ग या क्षेत्र से खोजें",
      regionLabel: "क्षेत्र के अनुसार फ़िल्टर करें", allRegions: "सभी क्षेत्र",
      mapTitle: "गंतव्य मानचित्र", mapHint: "स्थान देखने के लिए मार्कर चुनें",
      mapHelp: "वैध निर्देशांक होने पर मानचित्र मार्कर दिखाई देंगे।",
      stopsTitle: "पर्यटक स्थल", places: "स्थान", loading: "गंतव्य लोड हो रहे हैं...",
      empty: "आपकी खोज से मेल खाने वाला कोई गंतव्य नहीं है।",
      storyEyebrow: "यात्रा की कहानियाँ", storiesTitle: "कहानियाँ और विवरण",
      moreStories: "अन्य स्थान देखें", openStory: "कहानी खोलें",
      photoCredit: "Wikimedia Commons पर फ़ोटो और लाइसेंस देखें",
      photoReference: "प्रतिनिधि चित्र",
      imageSearchError: "कुछ फ़ोटो नहीं मिल सकीं; प्रतिनिधि चित्र दिखाए जा रहे हैं।",
      regionUnknown: "क्षेत्र निर्दिष्ट नहीं", minutes: "मिनट", route: "मार्ग",
      routeUnknown: "मार्ग निर्दिष्ट नहीं", viewMap: "मानचित्र पर देखें"
    },
    sw: {
      brand: "Njia za Utalii", language: "Lugha", eyebrow: "Gundua Kolombia",
      menuLabel: "Menyu kuu", navHome: "Mwanzo", navExplore: "Gundua",
      navMap: "Ramani", navStories: "Maelezo", navPlaces: "Maeneo",
      activitiesTitle: "Shughuli zinazopendekezwa", costTitle: "Makadirio ya gharama ya kikundi",
      individualPackage: "Mtu mmoja · 1", familyPackage: "Familia · watu 4",
      businessPackage: "Biashara · watu 10",
      costIncludes: "Makadirio ya shughuli, kiingilio, mwongoza watalii na usafiri wa eneo inapohitajika.",
      costExcludes: "Hayajumuishi ndege, usafiri kati ya miji, malazi wala chakula.",
      estimateDisclaimer: "Haya ni makadirio, si nukuu rasmi. Thibitisha bei, msimu, vibali na nafasi kwa mtoa huduma. Jumla ya familia na biashara huzidisha makadirio ya mtu mmoja kwa idadi ya kundi.",
      title: "Maeneo ya kukumbukwa", subtitle: "Gundua maeneo, tamaduni na mandhari kote Kolombia.",
      searchLabel: "Tafuta maeneo", searchPlaceholder: "Tafuta kwa eneo, njia au kanda",
      regionLabel: "Chuja kwa kanda", allRegions: "Kanda zote",
      mapTitle: "Ramani ya maeneo", mapHint: "Chagua alama ili kuona eneo",
      mapHelp: "Alama huonekana kituo kinapokuwa na viwianishi sahihi.",
      stopsTitle: "Vivutio vya utalii", places: "maeneo", loading: "Inapakia maeneo...",
      empty: "Hakuna maeneo yanayolingana na utafutaji wako.",
      storyEyebrow: "Hadithi za safari", storiesTitle: "Hadithi na maelezo",
      moreStories: "Gundua maeneo mengine", openStory: "Fungua hadithi",
      photoCredit: "Tazama picha na leseni kwenye Wikimedia Commons",
      photoReference: "Picha ya uwakilishi",
      imageSearchError: "Baadhi ya picha hazikupatikana; picha za uwakilishi zinaonyeshwa.",
      regionUnknown: "Kanda haijatajwa", minutes: "dak", route: "Njia",
      routeUnknown: "Njia haijatajwa", viewMap: "Tazama kwenye ramani"
    }
  };

  angular.module("rutasApp").controller("RutasController", [
    "$scope", "$timeout", "apiService", "routeDetailsService",
    function ($scope, $timeout, apiService, routeDetailsService) {
      var map;
      var markerLayer;
      var defaultCenter = [4.57, -74.29];

      $scope.paradas = [];
      $scope.idiomas = [];
      $scope.idiomaActual = "es";
      $scope.busqueda = "";
      $scope.regionActual = "";
      $scope.cargando = false;
      $scope.errorParadas = "";
      $scope.errorIdiomas = "";
      $scope.historiaSeleccionada = null;
      $scope.errorImagenes = false;
      $scope.menuAbierto = false;

      $scope.t = function (key) {
        var currentMessages = messages[$scope.idiomaActual] || messages.es;
        return currentMessages[key] || messages.es[key] || key;
      };

      $scope.alternarMenu = function () {
        $scope.menuAbierto = !$scope.menuAbierto;
      };

      $scope.irASeccion = function (sectionId, event) {
        if (event) event.preventDefault();
        $scope.menuAbierto = false;
        $timeout(function () {
          var section = document.getElementById(sectionId);
          if (!section) return;
          if (window.location.hash !== "#" + sectionId) {
            window.location.hash = sectionId;
          }
          section.scrollIntoView({
            behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
            block: "start"
          });
        });
      };

      $scope.textoParada = function (stop, property) {
        var translation = stop.traducciones && stop.traducciones[$scope.idiomaActual];
        return translation && translation[property] || stop[property] || "";
      };

      $scope.historiaCorta = function (stop) {
        var translation = stop.traducciones && stop.traducciones[$scope.idiomaActual];
        var route = stop.ruta || {};
        return translation && (translation.historia || translation.story || translation.descripcion) ||
          stop.historia || stop.story || stop.descripcion || route.descripcion || "";
      };

      $scope.seleccionarHistoria = function (stop) {
        $scope.historiaSeleccionada = stop;
      };

      $scope.imagenParada = function (stop) {
        var route = stop.ruta || {};
        var image = stop.imagen || stop.image || stop.foto || stop.imageUrl ||
          route.imagen || route.image || route.foto || route.imageUrl;
        if (typeof image === "string" && image.trim()) return image;
        if (stop.fotoCommons && stop.fotoCommons.url) return stop.fotoCommons.url;

        var region = normalizeText(route.region || "");
        var city = normalizeText(route.ciudad && route.ciudad.nombre || "");
        var placeName = normalizeText([stop.nombre, route.nombre].join(" "));
        var routeType = normalizeText(route.tipo && route.tipo.nombre || "");
        if (placeName.indexOf("cabo de la vela") !== -1) return imageCatalog.caribe[1];
        if (placeName.indexOf("centro historico") !== -1 || city === "paris") {
          return imageCatalog.default[0];
        }
        if (routeType.indexOf("fluvial") !== -1 || placeName.indexOf("balneario") !== -1 ||
            placeName.indexOf("cascada") !== -1 || placeName.indexOf("rio ") !== -1) {
          var waterImages = imageCatalog["pacífica"];
          return waterImages[Math.abs(Number(stop.id) || 0) % waterImages.length];
        }
        var images = region.indexOf("amazon") !== -1 ? imageCatalog["amazonía"]
          : region.indexOf("andin") !== -1 ? imageCatalog.andina
          : region.indexOf("carib") !== -1 ? imageCatalog.caribe
          : region.indexOf("insular") !== -1 ? imageCatalog.insular
          : region.indexOf("orino") !== -1 ? imageCatalog["orinoquía"]
          : region.indexOf("pacif") !== -1 ? imageCatalog["pacífica"]
          : imageCatalog.default;
        var index = Math.abs(Number(stop.id) || 0) % images.length;
        return images[index];
      };

      $scope.costoGrupo = function (details, groupSize) {
        if (!details || !groupSize) return "";
        var minimum = formatAmount(details.minimum * groupSize, details.currency);
        var maximum = formatAmount(details.maximum * groupSize, details.currency);
        return minimum + " – " + maximum;
      };

      $scope.paradasFiltradas = function () {
        var term = ($scope.busqueda || "").trim().toLocaleLowerCase();
        return $scope.paradas.filter(function (stop) {
          var routeName = stop.ruta && stop.ruta.nombre || "";
          var region = stop.ruta && stop.ruta.region || "";
          var content = [
            $scope.textoParada(stop, "nombre"),
            $scope.textoParada(stop, "descripcion"),
            routeName,
            region
          ].join(" ").toLocaleLowerCase();
          var matchesSearch = !term || content.indexOf(term) !== -1;
          var matchesRegion = !$scope.regionActual || region === $scope.regionActual;
          return matchesSearch && matchesRegion;
        });
      };

      $scope.regiones = function () {
        var regions = [];
        $scope.paradas.forEach(function (stop) {
          var region = stop.ruta && stop.ruta.region;
          if (region && regions.indexOf(region) === -1) regions.push(region);
        });
        return regions.sort();
      };

      $scope.tieneCoordenadas = function (stop) {
        return !!getCoordinates(stop);
      };

      $scope.cambioIdioma = function () {
        document.documentElement.lang = $scope.idiomaActual;
        document.documentElement.dir = $scope.idiomaActual === "ar" ? "rtl" : "ltr";
        updateMarkers();
      };

      $scope.centrarParada = function (stop) {
        var coordinates = getCoordinates(stop);
        if (!map || !coordinates) return;
        var mapElement = document.getElementById("route-map");
        mapElement.scrollIntoView({
          behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
          block: "center"
        });
        map.invalidateSize();
        map.setView(coordinates, 14, { animate: true });
        markerLayer.eachLayer(function (marker) {
          var position = marker.getLatLng();
          if (position.lat === coordinates[0] && position.lng === coordinates[1]) {
            marker.openPopup();
          }
        });
      };

      function getCoordinates(stop) {
        if (stop.latitud === null || stop.latitud === undefined || stop.latitud === "" ||
            stop.longitud === null || stop.longitud === undefined || stop.longitud === "") return null;
        var latitude = Number(stop.latitud);
        var longitude = Number(stop.longitud);
        if (!Number.isFinite(latitude) || !Number.isFinite(longitude) ||
            latitude < -90 || latitude > 90 || longitude < -180 || longitude > 180) return null;
        return [latitude, longitude];
      }

      function normalizeText(value) {
        return String(value).toLocaleLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
      }

      function formatAmount(amount, currency) {
        return new Intl.NumberFormat("es-CO", { maximumFractionDigits: 0 }).format(amount) +
          " " + currency;
      }

      function isRelevantPhoto(photo, stopName) {
        if (!photo || !photo.title) return false;
        var words = normalizeText(stopName).split(/[^a-z0-9]+/).filter(function (word) {
          return word.length > 1 && ["de", "del", "la", "las", "el", "los", "y"].indexOf(word) === -1;
        });
        var genericPlaceWords = [
          "bahia", "balneario", "cascada", "cayo", "centro", "isla", "lagos",
          "muelle", "parque", "plaza", "puerta", "rio", "valle"
        ];
        var specificWords = words.filter(function (word) {
          return genericPlaceWords.indexOf(word) === -1;
        });
        var searchWords = specificWords.length ? specificWords : words;
        var title = normalizeText(photo.title);
        return searchWords.length > 0 && searchWords.every(function (word) {
          return title.indexOf(word) !== -1;
        });
      }

      function initializeMap() {
        map = L.map("route-map").setView(defaultCenter, 5);
        L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
          attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
          maxZoom: 19
        }).addTo(map);
        markerLayer = L.featureGroup().addTo(map);
        updateMarkers();
      }

      function updateMarkers() {
        if (!markerLayer) return;
        markerLayer.clearLayers();
        var bounds = [];

        $scope.paradasFiltradas().forEach(function (stop) {
          var coordinates = getCoordinates(stop);
          if (!coordinates) return;

          var marker = L.marker(coordinates);
          var popup = document.createElement("div");
          var title = document.createElement("strong");
          var region = document.createElement("div");
          title.textContent = $scope.textoParada(stop, "nombre");
          region.textContent = stop.ruta && stop.ruta.region || "";
          popup.appendChild(title);
          popup.appendChild(region);
          marker.bindPopup(popup).addTo(markerLayer);
          bounds.push(coordinates);
        });

        if (bounds.length) {
          map.fitBounds(bounds, { padding: [30, 30], maxZoom: 12 });
        } else {
          map.setView(defaultCenter, 5);
        }
      }

      function normalizeLanguage(item) {
        var code = typeof item === "string"
          ? item
          : item && (item.codigo || item.code || item.id || item.locale);
        if (!code) return null;

        var languageCode = String(code);
        var label = typeof item === "object" && (item.nombre || item.name || item.etiqueta || item.label);
        return {
          codigo: languageCode,
          nombre: label || languageNames[languageCode] || languageCode
        };
      }

      function refreshLanguages(apiLanguages) {
        var byCode = {};
        apiLanguages.forEach(function (item) {
          var language = normalizeLanguage(item);
          if (language) byCode[language.codigo] = language;
        });

        $scope.paradas.forEach(function (stop) {
          (stop.idiomasDisponibles || []).forEach(function (code) {
            if (!byCode[code]) {
              byCode[code] = {
                codigo: code,
                nombre: languageNames[code] || code
              };
            }
          });
        });

        $scope.idiomas = Object.keys(byCode).map(function (code) {
          return byCode[code];
        });

        if (!$scope.idiomas.some(function (language) {
          return language.codigo === $scope.idiomaActual;
        })) {
          $scope.idiomaActual = byCode.es ? "es" : ($scope.idiomas[0] && $scope.idiomas[0].codigo || "");
        }
        $scope.cambioIdioma();
      }

      function loadStops() {
        $scope.cargando = true;
        $scope.errorParadas = "";
        apiService.getStops().then(function (stops) {
          $scope.paradas = stops.map(function (stop, index) {
            var loadedStop = angular.extend({ id: "parada-" + index }, stop);
            loadedStop.detalleRuta = routeDetailsService.getForStop(loadedStop);
            return loadedStop;
          });
          updateStorySelection();
          refreshLanguages($scope.idiomas);
          updateMarkers();
          loadSiteImages();
        }).catch(function (response) {
          $scope.errorParadas = getErrorMessage(response);
        }).finally(function () {
          $scope.cargando = false;
        });
      }

      function loadLanguages() {
        apiService.getLanguages().then(function (languages) {
          refreshLanguages(languages);
        }).catch(function (response) {
          $scope.errorIdiomas = getErrorMessage(response);
          refreshLanguages([]);
        });
      }

      function getErrorMessage(response) {
        if (!response || response.status <= 0) {
          return "No fue posible conectar con la API. Revisa la URL y que el servidor esté activo.";
        }
        if (response.status === 404) {
          return "La API respondió 404. Verifica que exista el endpoint configurado.";
        }
        var data = response.data || {};
        return data.message || data.error || "Error " + response.status + " al comunicarse con la API.";
      }

      function updateStorySelection() {
        var visibleStops = $scope.paradasFiltradas();
        if (!visibleStops.length) {
          $scope.historiaSeleccionada = null;
          return;
        }

        for (var index = 0; index < visibleStops.length; index += 1) {
          if ($scope.historiaSeleccionada &&
              visibleStops[index].id === $scope.historiaSeleccionada.id) {
            $scope.historiaSeleccionada = visibleStops[index];
            return;
          }
        }
        $scope.historiaSeleccionada = visibleStops[0];
      }

      function loadSiteImages() {
        var pending = $scope.paradas.filter(function (stop) {
          var route = stop.ruta || {};
          var images = [
            stop.imagen, stop.image, stop.foto, stop.imageUrl,
            route.imagen, route.image, route.foto, route.imageUrl
          ];
          return !images.some(function (image) {
            return typeof image === "string" && image.trim();
          });
        });
        var nextIndex = 0;
        var activeRequests = 0;
        var failedRequests = 0;

        function next() {
          while (activeRequests < 3 && nextIndex < pending.length) {
            fetchImage(pending[nextIndex]);
            nextIndex += 1;
          }
        }

        function fetchImage(stop) {
          var route = stop.ruta || {};
          var city = route.ciudad || {};
          var country = city.pais || {};
          var query = [stop.nombre, city.nombre, country.nombre || "Colombia"]
            .filter(Boolean).join(" ");
          activeRequests += 1;

          apiService.searchCommonsImage(query).then(function (photo) {
            if (isRelevantPhoto(photo, stop.nombre)) stop.fotoCommons = photo;
          }).catch(function () {
            failedRequests += 1;
          }).finally(function () {
            activeRequests -= 1;
            if (nextIndex === pending.length && activeRequests === 0 && failedRequests) {
              $scope.errorImagenes = true;
            }
            next();
          });
        }

        next();
      }

      $scope.$watchGroup(["busqueda", "regionActual"], function () {
        updateMarkers();
        updateStorySelection();
      });
      $scope.$on("$destroy", function () {
        if (map) map.remove();
      });

      $timeout(function () {
        initializeMap();
        loadStops();
        loadLanguages();
      });
    }
  ]);
})();
