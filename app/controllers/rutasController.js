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
      navRestaurants: "Restaurantes", navRoutes: "Rutas",
      routesTitle: "Administrar rutas", routesLoading: "Cargando rutas...",
      routesEmpty: "No hay rutas disponibles para esta región.",
      routeCityManager: "Administrar rutas por ciudad",
      routeCitySelect: "Selecciona una ciudad",
      routeCityPlaceholder: "Elige una ciudad",
      routeCityRequired: "Selecciona una ciudad para consultar sus rutas.",
      cityRoutesLoading: "Cargando rutas de la ciudad...",
      cityRoutesEmpty: "Esta ciudad todavía no tiene rutas.",
      cityRoutesError: "No se pudieron cargar las rutas de la ciudad.",
      routeStopsSelect: "Ver paradas",
      routeStopsTitle: "Paradas de la ruta",
      routeStopsLoading: "Cargando paradas...",
      routeStopsEmpty: "Esta ruta todavía no tiene paradas.",
      routeStopsError: "No se pudieron cargar las paradas de esta ruta.",
      stopCreate: "Agregar parada", stopEdit: "Modificar parada",
      stopName: "Nombre de la parada", stopOrder: "Orden",
      stopDescription: "Descripción", stopLatitude: "Latitud",
      stopLongitude: "Longitud", stopTime: "Duración estimada (minutos)",
      stopVerificationSource: "Fuente de verificación (HTTPS)",
      stopSave: "Guardar parada", stopSaving: "Guardando parada...",
      stopCancel: "Cancelar", stopDelete: "Eliminar parada",
      stopDeleteConfirm: "¿Seguro que deseas eliminar esta parada?",
      stopDeleteFailed: "La API no pudo eliminar la parada.",
      stopSaved: "Parada guardada.", stopDeleted: "Parada eliminada.",
      stopRequired: "Completa el nombre, el orden, la latitud y la longitud.",
      stopOrderError: "El orden debe ser un número entero mayor que cero.",
      stopCoordinatesError: "Ingresa coordenadas válidas para la parada.",
      stopTimeError: "La duración debe ser un número entero mayor que cero.",
      stopSourceError: "Agrega una fuente HTTPS válida para verificar la parada.",
      stopRouteRequired: "Selecciona una ruta antes de administrar sus paradas.",
      routeCreate: "Agregar ruta", routeEdit: "Modificar ruta",
      routeName: "Nombre de la ruta", routeCity: "Ciudad", routeType: "Tipo de ruta",
      routeTrace: "Trazado en el mapa", routeTraceHelp: "Activa el trazado y haz clic en el mapa para agregar puntos.",
      routeStartDrawing: "Agregar puntos desde el mapa", routeStopDrawing: "Terminar trazado",
      routePoints: "Puntos del trazado", routeClearPoints: "Borrar puntos",
      routeSource: "Fuente verificable del trazado (HTTPS)", routeSave: "Guardar ruta",
      routeSaving: "Guardando ruta...",
      routeCancel: "Cancelar", routeDelete: "Eliminar ruta", routeShowMap: "Ver ruta en el mapa",
      routeDeleteConfirm: "¿Seguro que deseas eliminar esta ruta?",
      routeDeleteFailed: "La API no pudo eliminar la ruta; puede tener paradas asociadas.",
      routeSaved: "Ruta guardada.", routeSaveError: "No se pudo guardar la ruta.",
      routeLoadError: "No se pudieron cargar las rutas o catálogos.",
      routeRequired: "Completa el nombre, la ciudad y el tipo de ruta.",
      routeTraceError: "El trazado necesita al menos dos puntos válidos.",
      routeTraceSourceError: "Agrega al menos dos puntos antes de guardar una fuente del trazado.",
      routeSourceError: "Agrega una fuente HTTPS válida para el trazado.",
      routeDrawing: "Haz clic en dos o más puntos del mapa para dibujar la ruta.",
      reviewsTitle: "Reseñas del lugar", reviewsLoading: "Cargando reseñas...",
      reviewsEmpty: "Todavía no hay reseñas para este lugar.",
      reviewRating: "Calificación", reviewComment: "Comentario",
      reviewSubmit: "Publicar reseña", reviewSaving: "Enviando reseña...",
      reviewSaved: "Tu reseña fue publicada.", reviewError: "No se pudo publicar la reseña.",
      reviewRequired: "Escribe un comentario de hasta 2000 caracteres.",
      fourPhotoLoading: "Buscando cuatro fotos verificadas antes de mostrar precios...",
      fourPhotoRequired: "El precio se mostrará cuando haya cuatro fotos reales verificadas del lugar.",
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
      mapSearchTitle: "Buscar lugares emblemáticos",
      mapSearchCityLabel: "Ciudad",
      mapSearchCityPlaceholder: "Elige una ciudad",
      mapSearchPlaceLabel: "Lugar emblemático o tipo de lugar",
      mapSearchPlacePlaceholder: "Ej.: Monserrate, museo o plaza",
      mapSearchButton: "Buscar lugares emblemáticos",
      mapSearchHelp: "Busca monumentos, parques y otros sitios de OpenStreetMap mediante Photon. Verifica ubicación y acceso antes de visitar.",
      mapSearchLoading: "Buscando lugares emblemáticos...",
      mapSearchEmpty: "No se encontraron lugares para esta búsqueda en la ciudad.",
      mapSearchError: "No se pudo consultar OpenStreetMap. Intenta de nuevo más tarde.",
      mapSearchCityRequired: "Selecciona la ciudad en la que quieres buscar.",
      mapSearchQueryRequired: "Escribe al menos dos caracteres para buscar.",
      mapSearchSource: "Ver en OpenStreetMap",
      stopsTitle: "Paradas turísticas", places: "lugares", loading: "Cargando destinos...",
      empty: "No hay destinos que coincidan con la búsqueda.",
      storyEyebrow: "Relatos de viaje", storiesTitle: "Historias y descripciones",
      moreStories: "Explora otros sitios", openStory: "Abrir historia",
      photoCredit: "Ver foto y licencia en Wikimedia Commons",
      photoReference: "Imagen representativa",
      galleryTitle: "Galería del lugar y la ruta",
      routeGalleryTitle: "Galería de la ruta",
      routeGalleryEmpty: "Esta ruta todavía no tiene fotos verificadas en el catálogo.",
      galleryLoading: "Buscando fotografías del lugar...",
      galleryEmpty: "No hay más fotografías verificadas para este lugar.",
      restaurantsTitle: "Restaurantes cercanos",
      restaurantsLoading: "Buscando restaurantes registrados cerca...",
      restaurantsEmpty: "No encontramos restaurantes con nombre registrados en OpenStreetMap a menos de 3 km.",
      restaurantsError: "No se pudo consultar el mapa de restaurantes. Intenta de nuevo más tarde.",
      restaurantsHelp: "Lugares registrados por colaboradores de OpenStreetMap; el registro no confirma que estén abiertos ni que sirvan comida típica. Verifica antes de ir.",
      restaurantSource: "Ver ficha en OpenStreetMap",
      restaurantUnknownCuisine: "Tipo de cocina no especificado en el mapa",
      restaurantDistance: "del lugar",
      routeToRestaurant: "Trazar ruta vial",
      routeLoading: "Calculando ruta...",
      routeTitle: "Trazado vial calculado",
      routeDistance: "Distancia",
      routeDuration: "Tiempo estimado en automóvil",
      routeSourceNote: "Ruta calculada sobre la red vial de OpenStreetMap/OSRM; no es una ruta turística oficial. Confirma el estado de la vía.",
      routeError: "No se pudo calcular una ruta vial fiable para este restaurante.",
      imageSearchError: "No se pudieron consultar algunas fotos; se mantienen imágenes representativas.",
      regionUnknown: "Región no especificada", minutes: "min", route: "Ruta",
      routeUnknown: "Ruta no especificada", viewMap: "Ver en el mapa"
    },
    en: {
      brand: "Tourist Routes", language: "Language", eyebrow: "Discover Colombia",
      menuLabel: "Main menu", navHome: "Home", navExplore: "Explore",
      navMap: "Map", navStories: "Descriptions", navPlaces: "Places",
      navRestaurants: "Restaurants",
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
      mapSearchTitle: "Search landmarks",
      mapSearchCityLabel: "City",
      mapSearchCityPlaceholder: "Choose a city",
      mapSearchPlaceLabel: "Landmark or place type",
      mapSearchPlacePlaceholder: "E.g. Monserrate, museum or plaza",
      mapSearchButton: "Search the map",
      mapSearchHelp: "Search OpenStreetMap for monuments, parks and other places through Photon. Verify location and access before visiting.",
      mapSearchLoading: "Searching for landmarks...",
      mapSearchEmpty: "No places were found for this search in the city.",
      mapSearchError: "Could not search OpenStreetMap. Please try again later.",
      mapSearchCityRequired: "Choose the city you want to search in.",
      mapSearchQueryRequired: "Enter at least two characters to search.",
      mapSearchSource: "View on OpenStreetMap",
      stopsTitle: "Tourist spots", places: "places", loading: "Loading destinations...",
      empty: "No destinations match your search.",
      storyEyebrow: "Travel stories", storiesTitle: "Stories and descriptions",
      moreStories: "Explore other places", openStory: "Open story",
      photoCredit: "View photo and license on Wikimedia Commons",
      photoReference: "Representative image",
      galleryTitle: "Place and route gallery",
      routeGalleryTitle: "Route gallery",
      routeGalleryEmpty: "This route does not have verified photos in the catalog yet.",
      galleryLoading: "Searching for place photos...",
      galleryEmpty: "No additional verified photos were found for this place.",
      restaurantsTitle: "Nearby restaurants",
      restaurantsLoading: "Searching for mapped restaurants nearby...",
      restaurantsEmpty: "No named restaurants were found in OpenStreetMap within 3 km.",
      restaurantsError: "Could not load mapped restaurants. Please try again later.",
      restaurantsHelp: "Places mapped by OpenStreetMap contributors; the listing does not confirm opening status or local cuisine. Verify before visiting.",
      restaurantSource: "View OpenStreetMap entry",
      restaurantUnknownCuisine: "Cuisine not specified on the map",
      restaurantDistance: "from this place",
      routeToRestaurant: "Calculate road route",
      routeLoading: "Calculating route...",
      routeTitle: "Calculated road route",
      routeDistance: "Distance",
      routeDuration: "Estimated driving time",
      routeSourceNote: "Route calculated on the OpenStreetMap/OSRM road network; it is not an official tourist itinerary. Check road conditions.",
      routeError: "Could not calculate a reliable road route to this restaurant.",
      imageSearchError: "Some photos could not be retrieved; representative images are shown instead.",
      regionUnknown: "Region not specified", minutes: "min", route: "Route",
      routeUnknown: "Route not specified", viewMap: "View on map"
    },
    fr: {
      brand: "Routes touristiques", language: "Langue", eyebrow: "Découvrez la Colombie",
      menuLabel: "Menu principal", navHome: "Accueil", navExplore: "Explorer",
      navMap: "Carte", navStories: "Descriptions", navPlaces: "Lieux",
      navRestaurants: "Restaurants",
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
      mapSearchTitle: "Rechercher des lieux emblématiques",
      mapSearchCityLabel: "Ville",
      mapSearchCityPlaceholder: "Choisir une ville",
      mapSearchPlaceLabel: "Lieu emblématique ou type de lieu",
      mapSearchPlacePlaceholder: "Ex. Monserrate, musée ou place",
      mapSearchButton: "Rechercher sur la carte",
      mapSearchHelp: "Recherchez des monuments, parcs et autres lieux OpenStreetMap avec Photon. Vérifiez l’emplacement et l’accès avant la visite.",
      mapSearchLoading: "Recherche de lieux emblématiques...",
      mapSearchEmpty: "Aucun lieu trouvé pour cette recherche dans la ville.",
      mapSearchError: "Impossible de consulter OpenStreetMap. Réessayez plus tard.",
      mapSearchCityRequired: "Choisissez la ville où effectuer la recherche.",
      mapSearchQueryRequired: "Saisissez au moins deux caractères.",
      mapSearchSource: "Voir sur OpenStreetMap",
      stopsTitle: "Sites touristiques", places: "lieux", loading: "Chargement des destinations...",
      empty: "Aucune destination ne correspond à votre recherche.",
      storyEyebrow: "Récits de voyage", storiesTitle: "Histoires et descriptions",
      moreStories: "Découvrez d'autres lieux", openStory: "Ouvrir le récit",
      photoCredit: "Voir la photo et sa licence sur Wikimedia Commons",
      photoReference: "Image représentative",
      galleryTitle: "Galerie du lieu et de l’itinéraire",
      routeGalleryTitle: "Galerie de l’itinéraire",
      routeGalleryEmpty: "Aucune photo vérifiée n’est encore disponible pour cet itinéraire.",
      galleryLoading: "Recherche de photos du lieu...",
      galleryEmpty: "Aucune autre photo vérifiée n’a été trouvée.",
      restaurantsTitle: "Restaurants à proximité",
      restaurantsLoading: "Recherche des restaurants cartographiés à proximité...",
      restaurantsEmpty: "Aucun restaurant nommé trouvé sur OpenStreetMap dans un rayon de 3 km.",
      restaurantsError: "Impossible de charger les restaurants cartographiés.",
      restaurantsHelp: "Lieux enregistrés par les contributeurs OpenStreetMap ; leur présence ne confirme ni l’ouverture ni la cuisine locale. Vérifiez avant de vous déplacer.",
      restaurantSource: "Voir la fiche OpenStreetMap",
      restaurantUnknownCuisine: "Cuisine non précisée sur la carte",
      restaurantDistance: "du lieu",
      routeToRestaurant: "Calculer l’itinéraire routier",
      routeLoading: "Calcul de l’itinéraire...",
      routeTitle: "Itinéraire routier calculé",
      routeDistance: "Distance",
      routeDuration: "Durée estimée en voiture",
      routeSourceNote: "Itinéraire calculé sur le réseau routier OpenStreetMap/OSRM ; ce n’est pas un circuit touristique officiel. Vérifiez l’état des routes.",
      routeError: "Impossible de calculer un itinéraire routier fiable.",
      imageSearchError: "Certaines photos sont indisponibles ; des images représentatives sont affichées.",
      regionUnknown: "Région non précisée", minutes: "min", route: "Itinéraire",
      routeUnknown: "Itinéraire non précisé", viewMap: "Voir sur la carte"
    },
    pt: {
      brand: "Rotas turísticas", language: "Idioma", eyebrow: "Descubra a Colômbia",
      menuLabel: "Menu principal", navHome: "Início", navExplore: "Explorar",
      navMap: "Mapa", navStories: "Descrições", navPlaces: "Lugares",
      navRestaurants: "Restaurantes",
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
      mapSearchTitle: "Buscar pontos emblemáticos",
      mapSearchCityLabel: "Cidade",
      mapSearchCityPlaceholder: "Escolha uma cidade",
      mapSearchPlaceLabel: "Ponto emblemático ou tipo de lugar",
      mapSearchPlacePlaceholder: "Ex.: Monserrate, museu ou praça",
      mapSearchButton: "Buscar no mapa",
      mapSearchHelp: "Busque monumentos, parques e outros locais do OpenStreetMap via Photon. Verifique a localização e o acesso antes da visita.",
      mapSearchLoading: "Buscando pontos emblemáticos...",
      mapSearchEmpty: "Nenhum lugar foi encontrado para esta busca na cidade.",
      mapSearchError: "Não foi possível consultar o OpenStreetMap. Tente novamente mais tarde.",
      mapSearchCityRequired: "Escolha a cidade onde deseja pesquisar.",
      mapSearchQueryRequired: "Digite pelo menos dois caracteres.",
      mapSearchSource: "Ver no OpenStreetMap",
      stopsTitle: "Pontos turísticos", places: "lugares", loading: "Carregando destinos...",
      empty: "Nenhum destino corresponde à busca.",
      storyEyebrow: "Relatos de viagem", storiesTitle: "Histórias e descrições",
      moreStories: "Explore outros lugares", openStory: "Abrir história",
      photoCredit: "Ver foto e licença no Wikimedia Commons",
      photoReference: "Imagem representativa",
      galleryTitle: "Galeria do local e da rota",
      routeGalleryTitle: "Galeria da rota",
      routeGalleryEmpty: "Esta rota ainda não tem fotos verificadas no catálogo.",
      galleryLoading: "Buscando fotos do local...",
      galleryEmpty: "Não foram encontradas outras fotos verificadas.",
      restaurantsTitle: "Restaurantes próximos",
      restaurantsLoading: "Buscando restaurantes mapeados nas proximidades...",
      restaurantsEmpty: "Nenhum restaurante identificado no OpenStreetMap em até 3 km.",
      restaurantsError: "Não foi possível carregar os restaurantes mapeados.",
      restaurantsHelp: "Locais registrados por colaboradores do OpenStreetMap; o registro não confirma funcionamento nem culinária local. Verifique antes de visitar.",
      restaurantSource: "Ver registro no OpenStreetMap",
      restaurantUnknownCuisine: "Tipo de cozinha não especificado no mapa",
      restaurantDistance: "do local",
      routeToRestaurant: "Calcular rota rodoviária",
      routeLoading: "Calculando rota...",
      routeTitle: "Rota rodoviária calculada",
      routeDistance: "Distância",
      routeDuration: "Tempo estimado de carro",
      routeSourceNote: "Rota calculada na rede viária OpenStreetMap/OSRM; não é um roteiro turístico oficial. Confirme as condições da estrada.",
      routeError: "Não foi possível calcular uma rota rodoviária confiável.",
      imageSearchError: "Algumas fotos não foram encontradas; imagens representativas são exibidas.",
      regionUnknown: "Região não informada", minutes: "min", route: "Rota",
      routeUnknown: "Rota não informada", viewMap: "Ver no mapa"
    },
    ar: {
      brand: "مسارات سياحية", language: "اللغة", eyebrow: "اكتشف كولومبيا",
      menuLabel: "القائمة الرئيسية", navHome: "الرئيسية", navExplore: "استكشف",
      navMap: "الخريطة", navStories: "الأوصاف", navPlaces: "الأماكن",
      navRestaurants: "المطاعم",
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
      mapSearchTitle: "البحث عن معالم بارزة",
      mapSearchCityLabel: "المدينة",
      mapSearchCityPlaceholder: "اختر مدينة",
      mapSearchPlaceLabel: "معلم أو نوع المكان",
      mapSearchPlacePlaceholder: "مثال: مونسيرات أو متحف أو ساحة",
      mapSearchButton: "ابحث في الخريطة",
      mapSearchHelp: "ابحث عن المعالم والحدائق في OpenStreetMap عبر Photon. تحقق من الموقع وإمكانية الوصول قبل الزيارة.",
      mapSearchLoading: "جارٍ البحث عن المعالم...",
      mapSearchEmpty: "لم يتم العثور على أماكن مطابقة في المدينة.",
      mapSearchError: "تعذر البحث في OpenStreetMap. حاول مرة أخرى لاحقًا.",
      mapSearchCityRequired: "اختر المدينة التي تريد البحث فيها.",
      mapSearchQueryRequired: "أدخل حرفين على الأقل للبحث.",
      mapSearchSource: "عرض على OpenStreetMap",
      stopsTitle: "المعالم السياحية", places: "أماكن", loading: "جارٍ تحميل الوجهات...",
      empty: "لا توجد وجهات تطابق البحث.",
      storyEyebrow: "حكايات السفر", storiesTitle: "قصص وأوصاف",
      moreStories: "اكتشف أماكن أخرى", openStory: "افتح القصة",
      photoCredit: "عرض الصورة والترخيص في ويكيميديا كومنز",
      photoReference: "صورة تمثيلية",
      galleryTitle: "معرض صور المكان والمسار",
      routeGalleryTitle: "معرض صور المسار",
      routeGalleryEmpty: "لا تتوفر صور موثقة لهذا المسار في الكتالوج بعد.",
      galleryLoading: "جارٍ البحث عن صور للمكان...",
      galleryEmpty: "لم يتم العثور على صور إضافية موثقة.",
      restaurantsTitle: "مطاعم قريبة",
      restaurantsLoading: "جارٍ البحث عن المطاعم المسجلة على الخريطة...",
      restaurantsEmpty: "لم يتم العثور على مطاعم مسماة على OpenStreetMap ضمن 3 كم.",
      restaurantsError: "تعذر تحميل المطاعم المسجلة على الخريطة.",
      restaurantsHelp: "أماكن سجلها مساهمو OpenStreetMap؛ لا يؤكد التسجيل أنها مفتوحة أو تقدم طعامًا محليًا. تحقق قبل الزيارة.",
      restaurantSource: "عرض سجل OpenStreetMap",
      restaurantUnknownCuisine: "نوع المطبخ غير محدد على الخريطة",
      restaurantDistance: "من الموقع",
      routeToRestaurant: "احسب مسار الطريق",
      routeLoading: "جارٍ حساب المسار...",
      routeTitle: "مسار طريق محسوب",
      routeDistance: "المسافة",
      routeDuration: "الوقت المقدر بالسيارة",
      routeSourceNote: "تم حساب المسار على شبكة طرق OpenStreetMap/OSRM؛ وليس مسارًا سياحيًا رسميًا. تحقق من حالة الطريق.",
      routeError: "تعذر حساب مسار طريق موثوق إلى هذا المطعم.",
      imageSearchError: "تعذر جلب بعض الصور؛ تُعرض صور تمثيلية بدلاً منها.",
      regionUnknown: "المنطقة غير محددة", minutes: "دقيقة", route: "المسار",
      routeUnknown: "المسار غير محدد", viewMap: "عرض على الخريطة"
    },
    zh: {
      brand: "旅游路线", language: "语言", eyebrow: "探索哥伦比亚",
      menuLabel: "主菜单", navHome: "首页", navExplore: "探索",
      navMap: "地图", navStories: "介绍", navPlaces: "景点",
      navRestaurants: "餐厅",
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
      mapSearchTitle: "搜索知名地标",
      mapSearchCityLabel: "城市",
      mapSearchCityPlaceholder: "选择城市",
      mapSearchPlaceLabel: "地标或地点类型",
      mapSearchPlacePlaceholder: "例如：蒙塞拉特、博物馆或广场",
      mapSearchButton: "在地图上搜索",
      mapSearchHelp: "通过 Photon 搜索 OpenStreetMap 中记录的纪念碑、公园和其他地点。访问前请核实位置和通行情况。",
      mapSearchLoading: "正在搜索地标...",
      mapSearchEmpty: "该城市未找到符合条件的地点。",
      mapSearchError: "无法查询 OpenStreetMap，请稍后重试。",
      mapSearchCityRequired: "请选择要搜索的城市。",
      mapSearchQueryRequired: "请输入至少两个字符。",
      mapSearchSource: "在 OpenStreetMap 中查看",
      stopsTitle: "旅游景点", places: "个地点", loading: "正在加载目的地...",
      empty: "没有符合搜索条件的目的地。",
      storyEyebrow: "旅行故事", storiesTitle: "故事与介绍",
      moreStories: "探索其他地点", openStory: "打开故事",
      photoCredit: "在维基共享资源查看图片和许可",
      photoReference: "代表性图片",
      galleryTitle: "景点与路线照片库",
      routeGalleryTitle: "路线照片库",
      routeGalleryEmpty: "目录中暂时没有此路线的已核实照片。",
      galleryLoading: "正在搜索景点照片...",
      galleryEmpty: "未找到更多经过核实的照片。",
      restaurantsTitle: "附近餐厅",
      restaurantsLoading: "正在搜索地图上的附近餐厅...",
      restaurantsEmpty: "OpenStreetMap 上 3 公里内没有找到有名称的餐厅。",
      restaurantsError: "无法加载地图餐厅信息。",
      restaurantsHelp: "这些地点由 OpenStreetMap 志愿者标注；标注不代表仍在营业或提供当地菜肴。前往前请核实。",
      restaurantSource: "查看 OpenStreetMap 条目",
      restaurantUnknownCuisine: "地图未注明菜系",
      restaurantDistance: "距景点",
      routeToRestaurant: "计算道路路线",
      routeLoading: "正在计算路线...",
      routeTitle: "已计算的道路路线",
      routeDistance: "距离",
      routeDuration: "预计驾车时间",
      routeSourceNote: "路线根据 OpenStreetMap/OSRM 道路网络计算；并非官方旅游路线。请确认道路状况。",
      routeError: "无法计算可靠的道路路线。",
      imageSearchError: "部分照片无法获取；已改用代表性图片。",
      regionUnknown: "未注明地区", minutes: "分钟", route: "路线",
      routeUnknown: "未注明路线", viewMap: "在地图上查看"
    },
    hi: {
      brand: "पर्यटन मार्ग", language: "भाषा", eyebrow: "कोलंबिया की खोज करें",
      menuLabel: "मुख्य मेनू", navHome: "होम", navExplore: "खोजें",
      navMap: "मानचित्र", navStories: "विवरण", navPlaces: "स्थान",
      navRestaurants: "रेस्तराँ",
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
      mapSearchTitle: "प्रमुख स्थल खोजें",
      mapSearchCityLabel: "शहर",
      mapSearchCityPlaceholder: "शहर चुनें",
      mapSearchPlaceLabel: "प्रमुख स्थल या स्थान का प्रकार",
      mapSearchPlacePlaceholder: "जैसे: मोंसेराते, संग्रहालय या चौक",
      mapSearchButton: "मानचित्र पर खोजें",
      mapSearchHelp: "Photon के माध्यम से OpenStreetMap में दर्ज स्मारक, पार्क और अन्य स्थान खोजें। जाने से पहले स्थान और पहुँच की जाँच करें।",
      mapSearchLoading: "प्रमुख स्थल खोजे जा रहे हैं...",
      mapSearchEmpty: "इस शहर में इस खोज के लिए कोई स्थान नहीं मिला।",
      mapSearchError: "OpenStreetMap से खोज नहीं हो सकी। बाद में फिर प्रयास करें।",
      mapSearchCityRequired: "खोजने के लिए शहर चुनें।",
      mapSearchQueryRequired: "खोज के लिए कम से कम दो अक्षर लिखें।",
      mapSearchSource: "OpenStreetMap पर देखें",
      stopsTitle: "पर्यटक स्थल", places: "स्थान", loading: "गंतव्य लोड हो रहे हैं...",
      empty: "आपकी खोज से मेल खाने वाला कोई गंतव्य नहीं है।",
      storyEyebrow: "यात्रा की कहानियाँ", storiesTitle: "कहानियाँ और विवरण",
      moreStories: "अन्य स्थान देखें", openStory: "कहानी खोलें",
      photoCredit: "Wikimedia Commons पर फ़ोटो और लाइसेंस देखें",
      photoReference: "प्रतिनिधि चित्र",
      galleryTitle: "स्थान और मार्ग की फ़ोटो गैलरी",
      routeGalleryTitle: "मार्ग की फ़ोटो गैलरी",
      routeGalleryEmpty: "इस मार्ग के लिए कैटलॉग में अभी सत्यापित फ़ोटो नहीं हैं।",
      galleryLoading: "स्थान की फ़ोटो खोजी जा रही हैं...",
      galleryEmpty: "इस स्थान की अन्य सत्यापित फ़ोटो नहीं मिलीं।",
      restaurantsTitle: "आस-पास के रेस्तराँ",
      restaurantsLoading: "मानचित्र पर दर्ज आस-पास के रेस्तराँ खोजे जा रहे हैं...",
      restaurantsEmpty: "3 किमी के भीतर OpenStreetMap पर नाम वाले रेस्तराँ नहीं मिले।",
      restaurantsError: "मानचित्र के रेस्तराँ लोड नहीं हो सके।",
      restaurantsHelp: "OpenStreetMap योगदानकर्ताओं द्वारा दर्ज स्थान; यह दर्जा खुला होने या स्थानीय भोजन मिलने की पुष्टि नहीं करता। जाने से पहले जाँचें।",
      restaurantSource: "OpenStreetMap रिकॉर्ड देखें",
      restaurantUnknownCuisine: "मानचित्र पर भोजन का प्रकार निर्दिष्ट नहीं",
      restaurantDistance: "स्थान से",
      routeToRestaurant: "सड़क मार्ग गणना करें",
      routeLoading: "मार्ग की गणना हो रही है...",
      routeTitle: "गणना किया गया सड़क मार्ग",
      routeDistance: "दूरी",
      routeDuration: "अनुमानित ड्राइव समय",
      routeSourceNote: "OpenStreetMap/OSRM सड़क नेटवर्क पर गणना की गई; यह आधिकारिक पर्यटन मार्ग नहीं है। सड़क की स्थिति जाँचें।",
      routeError: "विश्वसनीय सड़क मार्ग की गणना नहीं हो सकी।",
      imageSearchError: "कुछ फ़ोटो नहीं मिल सकीं; प्रतिनिधि चित्र दिखाए जा रहे हैं।",
      regionUnknown: "क्षेत्र निर्दिष्ट नहीं", minutes: "मिनट", route: "मार्ग",
      routeUnknown: "मार्ग निर्दिष्ट नहीं", viewMap: "मानचित्र पर देखें"
    },
    sw: {
      brand: "Njia za Utalii", language: "Lugha", eyebrow: "Gundua Kolombia",
      menuLabel: "Menyu kuu", navHome: "Mwanzo", navExplore: "Gundua",
      navMap: "Ramani", navStories: "Maelezo", navPlaces: "Maeneo",
      navRestaurants: "Migahawa",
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
      mapSearchTitle: "Tafuta vivutio maarufu",
      mapSearchCityLabel: "Jiji",
      mapSearchCityPlaceholder: "Chagua jiji",
      mapSearchPlaceLabel: "Kivutio au aina ya eneo",
      mapSearchPlacePlaceholder: "Mfano: Monserrate, makumbusho au uwanja",
      mapSearchButton: "Tafuta kwenye ramani",
      mapSearchHelp: "Tafuta makaburi, bustani na maeneo mengine ya OpenStreetMap kupitia Photon. Hakiki eneo na ufikivu kabla ya kutembelea.",
      mapSearchLoading: "Inatafuta vivutio...",
      mapSearchEmpty: "Hakuna maeneo yaliyopatikana kwa utafutaji huu jijini.",
      mapSearchError: "Imeshindwa kutafuta kwenye OpenStreetMap. Jaribu tena baadaye.",
      mapSearchCityRequired: "Chagua jiji la kutafuta.",
      mapSearchQueryRequired: "Andika angalau herufi mbili ili kutafuta.",
      mapSearchSource: "Tazama kwenye OpenStreetMap",
      stopsTitle: "Vivutio vya utalii", places: "maeneo", loading: "Inapakia maeneo...",
      empty: "Hakuna maeneo yanayolingana na utafutaji wako.",
      storyEyebrow: "Hadithi za safari", storiesTitle: "Hadithi na maelezo",
      moreStories: "Gundua maeneo mengine", openStory: "Fungua hadithi",
      photoCredit: "Tazama picha na leseni kwenye Wikimedia Commons",
      photoReference: "Picha ya uwakilishi",
      galleryTitle: "Matunzio ya picha ya eneo na njia",
      routeGalleryTitle: "Matunzio ya picha ya njia",
      routeGalleryEmpty: "Bado hakuna picha zilizothibitishwa za njia hii kwenye katalogi.",
      galleryLoading: "Inatafuta picha za eneo...",
      galleryEmpty: "Hakuna picha nyingine zilizothibitishwa zilizopatikana.",
      restaurantsTitle: "Migahawa iliyo karibu",
      restaurantsLoading: "Inatafuta migahawa iliyo kwenye ramani karibu...",
      restaurantsEmpty: "Hakuna migahawa yenye jina iliyopatikana OpenStreetMap ndani ya kilomita 3.",
      restaurantsError: "Migahawa ya ramani haikuweza kupakiwa.",
      restaurantsHelp: "Maeneo yaliyowekwa na wachangiaji wa OpenStreetMap; rekodi haithibitishi kuwa yamefunguliwa au yana chakula cha eneo. Hakikisha kabla ya kutembelea.",
      restaurantSource: "Tazama rekodi ya OpenStreetMap",
      restaurantUnknownCuisine: "Aina ya chakula haijaonyeshwa kwenye ramani",
      restaurantDistance: "kutoka eneo",
      routeToRestaurant: "Kokotoa njia ya barabara",
      routeLoading: "Inakokotoa njia...",
      routeTitle: "Njia ya barabara iliyokokotolewa",
      routeDistance: "Umbali",
      routeDuration: "Muda wa makadirio kwa gari",
      routeSourceNote: "Njia imekokotolewa kwa mtandao wa barabara wa OpenStreetMap/OSRM; si ratiba rasmi ya utalii. Thibitisha hali ya barabara.",
      routeError: "Haikuwezekana kukokotoa njia ya barabara inayoaminika.",
      imageSearchError: "Baadhi ya picha hazikupatikana; picha za uwakilishi zinaonyeshwa.",
      regionUnknown: "Kanda haijatajwa", minutes: "dak", route: "Njia",
      routeUnknown: "Njia haijatajwa", viewMap: "Tazama kwenye ramani"
    }
  };

  angular.module("rutasApp").controller("RutasController", [
    "$scope", "$timeout", "apiService", "routeDetailsService", "nearbyPlacesService",
    function ($scope, $timeout, apiService, routeDetailsService, nearbyPlacesService) {
      var map;
      var markerLayer;
      var landmarkLayer;
      var restaurantLayer;
      var routeLayer;
      var touristRouteLayer;
      var routeDraftLayer;
      var restaurantRequestId = 0;
      var routeRequestId = 0;
      var reviewRequestId = 0;
      var cityRoutesRequestId = 0;
      var routeStopsRequestId = 0;
      var landmarkRequestId = 0;
      var photoCatalogPromise = null;
      var catalogPhotosByCityId = {};
      var catalogPhotosByStopId = {};
      var defaultCenter = [4.57, -74.29];

      $scope.paradas = [];
      $scope.rutas = [];
      $scope.rutasCiudad = [];
      $scope.ciudades = [];
      $scope.tiposRuta = [];
      $scope.ciudadSeleccionadaId = null;
      $scope.ciudadMapaId = null;
      $scope.rutaSeleccionada = null;
      $scope.paradasRuta = [];
      $scope.fotosRutaSeleccionada = [];
      $scope.idiomas = [];
      $scope.idiomaActual = "es";
      $scope.busqueda = "";
      $scope.busquedaLugarMapa = "";
      $scope.resultadosLugaresMapa = [];
      $scope.busquedaMapaEjecutada = false;
      $scope.cargandoLugaresMapa = false;
      $scope.errorLugaresMapa = "";
      $scope.regionActual = null;
      $scope.cargando = false;
      $scope.errorParadas = "";
      $scope.errorIdiomas = "";
      $scope.historiaSeleccionada = null;
      $scope.errorImagenes = false;
      $scope.menuAbierto = false;
      $scope.restaurantes = [];
      $scope.cargandoRestaurantes = false;
      $scope.errorRestaurantes = false;
      $scope.rutaRestaurante = null;
      $scope.cargandoRutaRestaurante = false;
      $scope.errorRutaRestaurante = false;
      $scope.cargandoRutas = false;
      $scope.errorRutas = "";
      $scope.errorFormularioRuta = "";
      $scope.mensajeRuta = "";
      $scope.routeForm = null;
      $scope.editingRouteId = null;
      $scope.editingRouteMetadata = null;
      $scope.cargandoRutasCiudad = false;
      $scope.errorRutasCiudad = "";
      $scope.cargandoParadasRuta = false;
      $scope.errorParadasRuta = "";
      $scope.cargandoCatalogoFotos = false;
      $scope.errorCatalogoFotos = "";
      $scope.stopForm = null;
      $scope.editingStopId = null;
      $scope.cargandoParada = false;
      $scope.errorFormularioParada = "";
      $scope.mensajeParada = "";
      $scope.dibujandoTrazado = false;
      $scope.errorCatalogosRuta = "";
      $scope.resenas = [];
      $scope.resenaNueva = { calificacion: 5, comentario: "" };
      $scope.cargandoResenas = false;
      $scope.enviandoResena = false;
      $scope.errorResenas = "";
      $scope.mensajeResena = "";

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

      $scope.seleccionarHistoria = function (stop, focusMap) {
        if (!stop) return;
        var sameStop = $scope.historiaSeleccionada &&
          $scope.historiaSeleccionada.id === stop.id;
        $scope.historiaSeleccionada = stop;
        if (focusMap) focusStopOnMap(stop);
        if (!sameStop) {
          loadReviews(stop);
          $scope.resenaNueva = { calificacion: 5, comentario: "" };
          $scope.mensajeResena = "";
        }
        if (sameStop && ($scope.cargandoRestaurantes || stop._restaurantsLoaded)) return;
        loadNearbyRestaurants(stop);
      };

      $scope.imagenParada = function (stop) {
        var route = stop.ruta || {};
        var image = stop.imagen || stop.image || stop.foto || stop.imageUrl ||
          route.imagen || route.image || route.foto || route.imageUrl;
        if (typeof image === "string" && image.trim()) return image;
        if (stop.fotoCommons && stop.fotoCommons.url) return stop.fotoCommons.url;
        if (stop.galeriaCommons && stop.galeriaCommons.length) return stop.galeriaCommons[0].url;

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

      $scope.galeriaParada = function (stop) {
        if (stop.galeriaCommons && stop.galeriaCommons.length) return stop.galeriaCommons;
        if (stop.fotoCommons) return [stop.fotoCommons];
        return [{
          url: $scope.imagenParada(stop),
          page: "",
          title: stop.nombre,
          isRepresentative: true
        }];
      };

      $scope.fotoActual = function (stop) {
        return stop.fotoSeleccionada || $scope.galeriaParada(stop)[0];
      };

      $scope.seleccionarFoto = function (stop, photo) {
        if (!stop || !photo) return;
        stop.fotoSeleccionada = photo;
        $scope.seleccionarHistoria(stop, true);
      };

      $scope.fotosCiudadSeleccionada = function () {
        return catalogPhotosByCityId[String($scope.ciudadSeleccionadaId)] || [];
      };

      function updateRouteGalleryPhotos() {
        if (!$scope.rutaSeleccionada || !$scope.paradasRuta.length) {
          $scope.fotosRutaSeleccionada = [];
          return;
        }

        var photoGroups = $scope.paradasRuta.slice().sort(function (first, second) {
          return Number(first.orden) - Number(second.orden);
        }).map(function (stop) {
          var photos = (catalogPhotosByStopId[String(stop.id)] || []).slice();
          var loadedStop = $scope.paradas.filter(function (candidate) {
            return String(candidate.id) === String(stop.id);
          })[0];
          (loadedStop && loadedStop.galeriaCommons || []).forEach(function (photo) {
            var duplicate = photos.some(function (existing) {
              return existing.url === photo.url;
            });
            if (!duplicate) photos.push(photo);
          });
          return {
            stopName: stop.nombre || "",
            photos: photos.filter(function (photo) {
              return photo && photo.url && photo.page && !photo.isRepresentative;
            })
          };
        });
        var result = [];
        var seen = Object.create(null);
        for (var photoIndex = 0; photoIndex < 8 && result.length < 12; photoIndex += 1) {
          var addedPhoto = false;
          photoGroups.forEach(function (group) {
            var photo = group.photos[photoIndex];
            if (!photo || seen[photo.url]) return;
            seen[photo.url] = true;
            result.push(angular.extend({}, photo, { stopName: group.stopName }));
            addedPhoto = true;
          });
          if (!addedPhoto) break;
        }
        $scope.fotosRutaSeleccionada = result;
      }

      $scope.nombreCiudadSeleccionada = function () {
        var city = $scope.ciudades.filter(function (candidate) {
          return String(candidate.id) === String($scope.ciudadSeleccionadaId);
        })[0];
        return city ? city.nombre : "";
      };

      $scope.cambioCiudadMapa = function () {
        landmarkRequestId += 1;
        $scope.resultadosLugaresMapa = [];
        $scope.busquedaMapaEjecutada = false;
        $scope.cargandoLugaresMapa = false;
        $scope.errorLugaresMapa = "";
        clearLandmarkMarkers();

        var city = getCityById($scope.ciudadMapaId);
        var coordinates = getCoordinates(city);
        if (!map) return;
        if (coordinates) map.setView(coordinates, 12, { animate: true });
        else updateMarkers();
      };

      $scope.limpiarResultadosBusquedaMapa = function () {
        landmarkRequestId += 1;
        $scope.resultadosLugaresMapa = [];
        $scope.busquedaMapaEjecutada = false;
        $scope.cargandoLugaresMapa = false;
        $scope.errorLugaresMapa = "";
        clearLandmarkMarkers();
      };

      $scope.buscarLugaresEmblematicos = function () {
        var query = String($scope.busquedaLugarMapa || "").trim();
        var city = getCityById($scope.ciudadMapaId);
        $scope.busquedaMapaEjecutada = true;
        $scope.errorLugaresMapa = "";
        if (!city) {
          $scope.errorLugaresMapa = $scope.t("mapSearchCityRequired");
          return;
        }
        if (query.length < 2) {
          $scope.errorLugaresMapa = $scope.t("mapSearchQueryRequired");
          return;
        }

        var requestId = ++landmarkRequestId;
        $scope.cargandoLugaresMapa = true;
        $scope.resultadosLugaresMapa = [];
        clearLandmarkMarkers();
        nearbyPlacesService.searchLandmarks(query, city).then(function (places) {
          if (requestId !== landmarkRequestId) return;
          $scope.resultadosLugaresMapa = places;
          updateLandmarkMarkers(places);
          if (places.length > 1 && landmarkLayer.getBounds().isValid()) {
            map.fitBounds(landmarkLayer.getBounds(), { padding: [30, 30], maxZoom: 15 });
          } else if (places.length) {
            map.setView([places[0].latitude, places[0].longitude], 15, { animate: true });
          }
        }).catch(function (error) {
          if (requestId !== landmarkRequestId) return;
          var status = error && Number.isFinite(error.status) && error.status > 0
            ? " (" + error.status + ")"
            : "";
          $scope.errorLugaresMapa = $scope.t("mapSearchError") + status;
        }).finally(function () {
          if (requestId === landmarkRequestId) $scope.cargandoLugaresMapa = false;
        });
      };

      $scope.centrarLugarMapa = function (place) {
        if (!map || !place) return;
        scrollToMap();
        map.invalidateSize();
        map.setView([place.latitude, place.longitude], Math.max(map.getZoom(), 15), {
          animate: true
        });
        if (place.marker) place.marker.openPopup();
      };

      $scope.fotoPrincipal = function (stop) {
        return $scope.fotoActual(stop).url;
      };

      $scope.fotosReales = function (stop) {
        return (stop && stop.galeriaCommons || []).filter(function (photo) {
          return photo && !photo.isRepresentative && photo.page;
        }).length;
      };

      $scope.precioVisible = function (stop) {
        return !stop || !stop.detalleRuta || $scope.fotosReales(stop) >= 4;
      };

      $scope.iniciarRutaNueva = function () {
        if (!$scope.ciudadSeleccionadaId) {
          $scope.errorRutasCiudad = $scope.t("routeCityRequired");
          return;
        }
        $scope.editingRouteId = null;
        $scope.editingRouteMetadata = null;
        $scope.dibujandoTrazado = false;
        $scope.routeForm = {
          nombre: "",
          ciudadId: $scope.ciudadSeleccionadaId,
          tipoId: "",
          trazado: [],
          fuenteTrazado: ""
        };
        $scope.errorFormularioRuta = "";
        $scope.mensajeRuta = "";
        $scope.errorRutasCiudad = "";
        clearRouteDraft();
      };

      $scope.editarRuta = function (route) {
        if (!route) return;
        $scope.seleccionarRutaGestion(route);
        $scope.editingRouteId = route.id;
        $scope.editingRouteMetadata = angular.copy(route);
        $scope.dibujandoTrazado = false;
        $scope.routeForm = {
          nombre: route.nombre || "",
          ciudadId: route.ciudad && route.ciudad.id || $scope.ciudadSeleccionadaId,
          tipoId: route.tipo && route.tipo.id || "",
          trazado: getRoutePoints(route),
          fuenteTrazado: route.fuenteTrazado || ""
        };
        $scope.errorFormularioRuta = "";
        $scope.mensajeRuta = "";
        updateRouteDraft();
      };

      $scope.cancelarEdicionRuta = function () {
        $scope.routeForm = null;
        $scope.editingRouteId = null;
        $scope.editingRouteMetadata = null;
        $scope.dibujandoTrazado = false;
        $scope.errorFormularioRuta = "";
        clearRouteDraft();
      };

      $scope.alternarDibujoRuta = function () {
        if (!$scope.routeForm) return;
        $scope.dibujandoTrazado = !$scope.dibujandoTrazado;
        $scope.errorFormularioRuta = "";
      };

      $scope.quitarPuntoRuta = function (index) {
        if (!$scope.routeForm) return;
        $scope.routeForm.trazado.splice(index, 1);
        updateRouteDraft();
      };

      $scope.limpiarTrazadoRuta = function () {
        if (!$scope.routeForm) return;
        $scope.routeForm.trazado = [];
        $scope.errorFormularioRuta = "";
        updateRouteDraft();
      };

      $scope.verRutaEnMapa = function (route) {
        if (!map || !route) return;
        scrollToMap();
        var points = getRoutePoints(route);
        if (points.length > 1) {
          map.fitBounds(points.map(function (point) {
            return [point.latitud, point.longitud];
          }), { padding: [40, 40], maxZoom: 14 });
          return;
        }
        var routeStops = $scope.paradas.filter(function (stop) {
          return stop.ruta && String(stop.ruta.id) === String(route.id);
        });
        if (routeStops.length) {
          focusStopOnMap(routeStops[0]);
          return;
        }
        var cityCoordinates = route.ciudad && getCoordinates(route.ciudad);
        if (cityCoordinates) map.setView(cityCoordinates, 12);
      };

      $scope.guardarRuta = function () {
        if (!$scope.routeForm) return;
        var form = $scope.routeForm;
        var points = form.trazado || [];
        var name = String(form.nombre || "").trim();
        if (!name || !form.ciudadId || !form.tipoId) {
          $scope.errorFormularioRuta = $scope.t("routeRequired");
          return;
        }
        if (points.length === 1 || (points.length > 0 && points.length < 2) ||
            points.some(function (point) {
              return !isValidCoordinate(point.latitud, point.longitud);
            })) {
          $scope.errorFormularioRuta = $scope.t("routeTraceError");
          return;
        }
        var source = String(form.fuenteTrazado || "").trim();
        if (source && points.length < 2) {
          $scope.errorFormularioRuta = $scope.t("routeTraceSourceError");
          return;
        }
        if (points.length >= 2 && !isHttpsUrl(source)) {
          $scope.errorFormularioRuta = $scope.t("routeSourceError");
          return;
        }

        var payload = {
          nombre: name,
          ciudad: { id: Number(form.ciudadId) },
          tipo: { id: Number(form.tipoId) }
        };
        if (points.length >= 2) {
          payload.trazado = points.map(function (point) {
            return {
              longitud: Number(point.longitud),
              latitud: Number(point.latitud)
            };
          });
          payload.fuenteTrazado = source;
        }
        if ($scope.editingRouteMetadata) {
          payload.descripcion = $scope.editingRouteMetadata.descripcion || "";
          payload.region = $scope.editingRouteMetadata.region || "";
          payload.idiomasDisponibles = angular.copy(
            $scope.editingRouteMetadata.idiomasDisponibles || []
          );
          payload.traducciones = angular.copy(
            $scope.editingRouteMetadata.traducciones || {}
          );
        }

        $scope.errorFormularioRuta = "";
        $scope.mensajeRuta = "";
        $scope.cargandoRutas = true;
        var cityId = $scope.ciudadSeleccionadaId;
        var editingRouteId = $scope.editingRouteId;
        apiService.saveRoute(payload, editingRouteId).then(function (response) {
          var savedRoute = response && response.data || {};
          $scope.mensajeRuta = $scope.t("routeSaved");
          $scope.cancelarEdicionRuta();
          loadRoutesByCity(cityId, savedRoute.id || editingRouteId);
          loadRoutes($scope.regionActual);
          loadStops();
        }).catch(function (error) {
          $scope.errorFormularioRuta = getErrorMessage(error);
        }).finally(function () {
          $scope.cargandoRutas = false;
        });
      };

      $scope.eliminarRuta = function (route) {
        if (!route || !route.id || !window.confirm($scope.t("routeDeleteConfirm"))) return;
        $scope.errorRutas = "";
        var cityId = $scope.ciudadSeleccionadaId;
        var selectedRouteId = $scope.rutaSeleccionada && $scope.rutaSeleccionada.id;
        var routeToKeep = String(selectedRouteId) === String(route.id) ? null : selectedRouteId;
        apiService.deleteRoute(route.id).then(function (response) {
          if (response && response.data === false) {
            $scope.errorRutas = $scope.t("routeDeleteFailed");
            return;
          }
          if (String($scope.editingRouteId) === String(route.id)) {
            $scope.cancelarEdicionRuta();
          }
          if (String(selectedRouteId) === String(route.id)) {
            $scope.rutaSeleccionada = null;
            $scope.paradasRuta = [];
            $scope.stopForm = null;
          }
          loadRoutesByCity(cityId, routeToKeep);
          loadRoutes($scope.regionActual);
          loadStops();
        }).catch(function (error) {
          $scope.errorRutas = getErrorMessage(error);
        });
      };

      $scope.seleccionarCiudadGestion = function () {
        $scope.rutasCiudad = [];
        $scope.rutaSeleccionada = null;
        $scope.paradasRuta = [];
        $scope.stopForm = null;
        $scope.editingStopId = null;
        $scope.errorRutasCiudad = "";
        $scope.errorParadasRuta = "";
        $scope.mensajeRuta = "";
        $scope.mensajeParada = "";
        $scope.cancelarEdicionRuta();
        if (!$scope.ciudadSeleccionadaId) return;
        loadRoutesByCity($scope.ciudadSeleccionadaId, null);
      };

      $scope.seleccionarRutaGestion = function (route) {
        $scope.rutaSeleccionada = route || null;
        $scope.paradasRuta = [];
        $scope.fotosRutaSeleccionada = [];
        $scope.stopForm = null;
        $scope.editingStopId = null;
        $scope.errorParadasRuta = "";
        $scope.errorFormularioParada = "";
        $scope.mensajeParada = "";
        if (!route || !route.id) return;
        loadStopsByRoute(route.id);
      };

      $scope.iniciarParadaNueva = function () {
        if (!$scope.rutaSeleccionada) {
          $scope.errorParadasRuta = $scope.t("stopRouteRequired");
          return;
        }
        var lastOrder = $scope.paradasRuta.reduce(function (maximum, stop) {
          return Math.max(maximum, Number(stop.orden) || 0);
        }, 0);
        $scope.editingStopId = null;
        $scope.stopForm = {
          nombre: "",
          orden: lastOrder + 1,
          descripcion: "",
          latitud: "",
          longitud: "",
          tiempo: "",
          fuenteVerificacion: ""
        };
        $scope.errorFormularioParada = "";
        $scope.mensajeParada = "";
      };

      $scope.editarParada = function (stop) {
        if (!stop) return;
        $scope.editingStopId = stop.id;
        $scope.stopForm = {
          nombre: stop.nombre || "",
          orden: Number(stop.orden),
          descripcion: stop.descripcion || "",
          latitud: Number(stop.latitud),
          longitud: Number(stop.longitud),
          tiempo: stop.tiempo === null || stop.tiempo === undefined ? "" : Number(stop.tiempo),
          fuenteVerificacion: stop.fuenteVerificacion || ""
        };
        $scope.errorFormularioParada = "";
        $scope.mensajeParada = "";
      };

      $scope.cancelarEdicionParada = function () {
        $scope.stopForm = null;
        $scope.editingStopId = null;
        $scope.errorFormularioParada = "";
      };

      $scope.guardarParada = function () {
        if (!$scope.stopForm || !$scope.rutaSeleccionada) return;
        var form = $scope.stopForm;
        var name = String(form.nombre || "").trim();
        var order = Number(form.orden);
        var latitude = Number(form.latitud);
        var longitude = Number(form.longitud);
        var time = form.tiempo === "" || form.tiempo === null ? null : Number(form.tiempo);
        var source = String(form.fuenteVerificacion || "").trim();

        if (!name || name.length > 50 || !Number.isInteger(order) || order < 1 ||
            form.latitud === "" || form.longitud === "") {
          $scope.errorFormularioParada = $scope.t("stopRequired");
          return;
        }
        if (!isValidCoordinate(latitude, longitude)) {
          $scope.errorFormularioParada = $scope.t("stopCoordinatesError");
          return;
        }
        if (time !== null && (!Number.isInteger(time) || time < 1)) {
          $scope.errorFormularioParada = $scope.t("stopTimeError");
          return;
        }
        if (!isHttpsUrl(source)) {
          $scope.errorFormularioParada = $scope.t("stopSourceError");
          return;
        }

        var selectedStop = $scope.editingStopId === null ? null
          : $scope.paradasRuta.filter(function (stop) {
            return String(stop.id) === String($scope.editingStopId);
          })[0];
        var translations = selectedStop && selectedStop.traducciones
          ? angular.copy(selectedStop.traducciones)
          : {};
        translations.es = angular.extend({}, translations.es || {}, {
          nombre: name,
          descripcion: String(form.descripcion || "").trim()
        });
        var availableLanguages = selectedStop && Array.isArray(selectedStop.idiomasDisponibles)
          ? selectedStop.idiomasDisponibles.slice()
          : [];
        if (availableLanguages.indexOf("es") === -1) availableLanguages.push("es");

        var payload = {
          orden: order,
          nombre: name,
          ruta: { id: Number($scope.rutaSeleccionada.id) },
          longitud: longitude,
          latitud: latitude,
          tiempo: time,
          descripcion: String(form.descripcion || "").trim(),
          fuenteVerificacion: source,
          idiomasDisponibles: availableLanguages,
          traducciones: translations
        };

        $scope.errorFormularioParada = "";
        $scope.mensajeParada = "";
        $scope.cargandoParada = true;
        var routeId = $scope.rutaSeleccionada.id;
        apiService.saveStop(payload, $scope.editingStopId).then(function () {
          $scope.mensajeParada = $scope.t("stopSaved");
          $scope.cancelarEdicionParada();
          loadStopsByRoute(routeId);
          loadStops();
        }).catch(function (error) {
          $scope.errorFormularioParada = getErrorMessage(error);
        }).finally(function () {
          $scope.cargandoParada = false;
        });
      };

      $scope.eliminarParada = function (stop) {
        if (!stop || !stop.id || !window.confirm($scope.t("stopDeleteConfirm"))) return;
        $scope.errorParadasRuta = "";
        var routeId = $scope.rutaSeleccionada && $scope.rutaSeleccionada.id;
        apiService.deleteStop(stop.id).then(function (response) {
          if (response && response.data === false) {
            $scope.errorParadasRuta = $scope.t("stopDeleteFailed");
            return;
          }
          $scope.mensajeParada = $scope.t("stopDeleted");
          if (String($scope.editingStopId) === String(stop.id)) {
            $scope.cancelarEdicionParada();
          }
          if (routeId !== null && routeId !== undefined) loadStopsByRoute(routeId);
          loadStops();
        }).catch(function (error) {
          $scope.errorParadasRuta = getErrorMessage(error);
        });
      };

      $scope.fotosDeResena = function (review) {
        return review && (review.fotos || review.photos) || [];
      };

      $scope.urlFotoResena = function (review, photo) {
        if (photo && typeof photo === "object" && photo.url) return photo.url;
        var fileName = typeof photo === "string" ? photo
          : photo && (photo.nombreArchivo || photo.fileName || photo.nombre);
        return review && review.id && fileName
          ? apiService.getReviewPhotoUrl(review.id, fileName)
          : "";
      };

      $scope.publicarResena = function () {
        var stop = $scope.historiaSeleccionada;
        var rating = Number($scope.resenaNueva.calificacion);
        var comment = String($scope.resenaNueva.comentario || "").trim();
        if (!stop || !stop.id || !Number.isInteger(rating) ||
            rating < 1 || rating > 5 || !comment || comment.length > 2000) {
          $scope.errorResenas = $scope.t("reviewRequired");
          return;
        }
        $scope.errorResenas = "";
        $scope.mensajeResena = "";
        $scope.enviandoResena = true;
        apiService.createReview(stop.id, {
          calificacion: rating,
          comentario: comment
        }).then(function () {
          $scope.mensajeResena = $scope.t("reviewSaved");
          $scope.resenaNueva = { calificacion: 5, comentario: "" };
          loadReviews(stop);
        }).catch(function (error) {
          $scope.errorResenas = getErrorMessage(error);
        }).finally(function () {
          $scope.enviandoResena = false;
        });
      };

      $scope.costoGrupo = function (details, groupSize) {
        if (!details || !groupSize) return "";
        var minimum = formatAmount(details.minimum * groupSize, details.currency);
        var maximum = formatAmount(details.maximum * groupSize, details.currency);
        return minimum + " – " + maximum;
      };

      $scope.formatoDistancia = function (distanceMeters) {
        if (!Number.isFinite(Number(distanceMeters))) return "";
        var distance = Number(distanceMeters);
        return distance >= 1000 ? (distance / 1000).toFixed(1) + " km"
          : Math.round(distance) + " m";
      };

      $scope.formatoDuracion = function (durationSeconds) {
        return Math.max(1, Math.round(Number(durationSeconds) / 60)) + " " + $scope.t("minutes");
      };

      $scope.trazarRutaRestaurante = function (restaurant) {
        var coordinates = getCoordinates($scope.historiaSeleccionada);
        if (!coordinates || !restaurant || !map || !routeLayer) return;
        $scope.cargandoRutaRestaurante = true;
        $scope.errorRutaRestaurante = false;
        $scope.rutaRestaurante = null;
        routeLayer.clearLayers();

        nearbyPlacesService.getDrivingRoute(
          coordinates,
          [restaurant.latitude, restaurant.longitude]
        ).then(function (route) {
          $scope.rutaRestaurante = angular.extend({ restaurant: restaurant }, route);
          L.polyline(route.coordinates, {
            color: "#b94f2f",
            weight: 5,
            opacity: 0.88
          }).addTo(routeLayer);
          map.fitBounds(routeLayer.getBounds(), { padding: [40, 40], maxZoom: 15 });
        }).catch(function () {
          $scope.errorRutaRestaurante = true;
        }).finally(function () {
          $scope.cargandoRutaRestaurante = false;
        });
      };

      $scope.paradasFiltradas = function () {
        var term = ($scope.busqueda || "").trim().toLocaleLowerCase();
        return $scope.paradas.filter(function (stop) {
          var routeName = stop.ruta && stop.ruta.nombre || "";
          var region = getRegion(stop);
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
          var region = getRegion(stop);
          if (region && regions.indexOf(region) === -1) regions.push(region);
        });
        return regions.sort();
      };

      $scope.regionParada = getRegion;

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
        $scope.seleccionarHistoria(stop);
        scrollToMap();
        focusStopOnMap(stop);
      };

      function scrollToMap() {
        var mapElement = document.getElementById("route-map");
        if (!mapElement) return;
        mapElement.scrollIntoView({
          behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
          block: "center"
        });
      }

      function focusStopOnMap(stop) {
        var coordinates = getCoordinates(stop);
        if (!map || !coordinates) return;
        map.invalidateSize();
        map.setView(coordinates, Math.max(map.getZoom(), 14), { animate: true });
        if (!markerLayer) return;
        markerLayer.eachLayer(function (marker) {
          var position = marker.getLatLng();
          if (position.lat === coordinates[0] && position.lng === coordinates[1]) {
            marker.openPopup();
          }
        });
      }

      function getRegion(stop) {
        var region = stop && (stop.ruta && stop.ruta.region || stop.region);
        return region ? String(region).trim() : "";
      }

      function getCoordinates(stop) {
        if (!stop) return null;
        if (stop.latitud === null || stop.latitud === undefined || stop.latitud === "" ||
            stop.longitud === null || stop.longitud === undefined || stop.longitud === "") return null;
        var latitude = Number(stop.latitud);
        var longitude = Number(stop.longitud);
        if (!Number.isFinite(latitude) || !Number.isFinite(longitude) ||
            latitude < -90 || latitude > 90 || longitude < -180 || longitude > 180) return null;
        return [latitude, longitude];
      }

      function getCityById(cityId) {
        return $scope.ciudades.filter(function (city) {
          return String(city.id) === String(cityId);
        })[0] || null;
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
          "muelle", "parque", "plaza", "puerta", "rio", "valle", "nacional", "natural"
        ];
        var specificWords = words.filter(function (word) {
          return genericPlaceWords.indexOf(word) === -1;
        });
        var searchWords = specificWords.length ? specificWords : words;
        var titleWords = normalizeText(photo.title).split(/[^a-z0-9]+/);
        var matchedWords = searchWords.filter(function (word) {
          return titleWords.indexOf(word) !== -1;
        });
        return searchWords.length > 0 && matchedWords.length > 0;
      }

      function initializeMap() {
        map = L.map("route-map").setView(defaultCenter, 5);
        L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
          attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
          maxZoom: 19
        }).addTo(map);
        markerLayer = L.featureGroup().addTo(map);
        landmarkLayer = L.featureGroup().addTo(map);
        restaurantLayer = L.layerGroup().addTo(map);
        routeLayer = L.featureGroup().addTo(map);
        touristRouteLayer = L.featureGroup().addTo(map);
        routeDraftLayer = L.featureGroup().addTo(map);
        map.on("click", function (event) {
          if (!$scope.dibujandoTrazado || !$scope.routeForm) return;
          $scope.$applyAsync(function () {
            $scope.routeForm.trazado.push({
              latitud: event.latlng.lat,
              longitud: event.latlng.lng
            });
            updateRouteDraft();
          });
        });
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
          region.textContent = getRegion(stop);
          popup.appendChild(title);
          popup.appendChild(region);
          marker.bindPopup(popup).addTo(markerLayer);
          marker.on("click", function () {
            $scope.$applyAsync(function () {
              $scope.seleccionarHistoria(stop);
            });
          });
          bounds.push(coordinates);
        });

        if (bounds.length) {
          map.fitBounds(bounds, { padding: [30, 30], maxZoom: 12 });
        } else {
          map.setView(defaultCenter, 5);
        }
      }

      function clearLandmarkMarkers() {
        if (landmarkLayer) landmarkLayer.clearLayers();
      }

      function updateLandmarkMarkers(places) {
        if (!landmarkLayer) return;
        landmarkLayer.clearLayers();
        (places || []).forEach(function (place) {
          if (!isValidCoordinate(place.latitude, place.longitude)) return;
          var marker = L.marker([place.latitude, place.longitude]);
          var popup = document.createElement("div");
          var name = document.createElement("strong");
          name.textContent = place.name;
          popup.appendChild(name);
          if (place.category) {
            var category = document.createElement("div");
            category.textContent = place.category;
            popup.appendChild(category);
          }
          var source = document.createElement("a");
          source.href = place.sourceUrl;
          source.target = "_blank";
          source.rel = "noopener noreferrer";
          source.textContent = $scope.t("mapSearchSource");
          popup.appendChild(source);
          marker.bindPopup(popup).addTo(landmarkLayer);
          place.marker = marker;
        });
      }

      function updateTouristRoutes() {
        if (!touristRouteLayer) return;
        touristRouteLayer.clearLayers();
        $scope.rutas.forEach(function (route) {
          var points = getRoutePoints(route).map(function (point) {
            return [point.latitud, point.longitud];
          });
          if (points.length < 2) return;
          var line = L.polyline(points, {
            color: "#315f9b",
            weight: 4,
            opacity: 0.78
          }).addTo(touristRouteLayer);
          line.bindPopup(route.nombre || $scope.t("route"));
        });
      }

      function updateRouteDraft() {
        if (!routeDraftLayer) return;
        routeDraftLayer.clearLayers();
        var points = $scope.routeForm && $scope.routeForm.trazado || [];
        var coordinates = points.filter(function (point) {
          return isValidCoordinate(point.latitud, point.longitud);
        }).map(function (point) {
          return [Number(point.latitud), Number(point.longitud)];
        });
        if (coordinates.length > 1) {
          L.polyline(coordinates, {
            color: "#b94f2f",
            weight: 5,
            dashArray: "8 8"
          }).addTo(routeDraftLayer);
        }
        coordinates.forEach(function (coordinate) {
          L.circleMarker(coordinate, {
            radius: 5,
            color: "#81391f",
            fillColor: "#fff",
            fillOpacity: 1
          }).addTo(routeDraftLayer);
        });
      }

      function clearRouteDraft() {
        if (routeDraftLayer) routeDraftLayer.clearLayers();
      }

      function getRoutePoints(route) {
        var trace = route && route.trazado;
        if (trace && !Array.isArray(trace) && Array.isArray(trace.coordinates)) {
          trace = trace.coordinates;
        }
        if (!Array.isArray(trace)) return [];
        return trace.map(function (point) {
          var latitude = Array.isArray(point) ? point[1] : point && point.latitud;
          var longitude = Array.isArray(point) ? point[0] : point && point.longitud;
          return { latitud: Number(latitude), longitud: Number(longitude) };
        }).filter(function (point) {
          return isValidCoordinate(point.latitud, point.longitud);
        });
      }

      function isValidCoordinate(latitude, longitude) {
        var lat = Number(latitude);
        var lon = Number(longitude);
        return Number.isFinite(lat) && Number.isFinite(lon) &&
          lat >= -90 && lat <= 90 && lon >= -180 && lon <= 180;
      }

      function isHttpsUrl(value) {
        return /^https:\/\/[a-z0-9.-]+\.[a-z]{2,}(?::\d+)?(?:[/?#][^\s]*)?$/i.test(value);
      }

      function updateRestaurantMarkers(restaurants) {
        if (!restaurantLayer) return;
        restaurantLayer.clearLayers();
        (restaurants || []).forEach(function (restaurant) {
          var marker = L.circleMarker(
            [restaurant.latitude, restaurant.longitude],
            {
              radius: 8,
              color: "#713b16",
              weight: 2,
              fillColor: "#f0a74a",
              fillOpacity: 0.95
            }
          );
          var popup = document.createElement("div");
          var name = document.createElement("strong");
          var source = document.createElement("a");
          name.textContent = restaurant.name;
          source.href = restaurant.sourceUrl;
          source.target = "_blank";
          source.rel = "noopener noreferrer";
          source.textContent = "OpenStreetMap";
          popup.appendChild(name);
          popup.appendChild(document.createElement("br"));
          popup.appendChild(source);
          marker.bindPopup(popup).addTo(restaurantLayer);
        });
      }

      function loadRoutes(region) {
        $scope.cargandoRutas = true;
        $scope.errorRutas = "";
        var requestId = ++routeRequestId;
        apiService.getRoutes(region).then(function (routes) {
          if (requestId !== routeRequestId) return;
          $scope.rutas = routes;
          updateTouristRoutes();
        }).catch(function (error) {
          if (requestId === routeRequestId) $scope.errorRutas = getErrorMessage(error);
        }).finally(function () {
          if (requestId === routeRequestId) $scope.cargandoRutas = false;
        });
      }

      function loadRouteCatalogs() {
        $scope.errorCatalogosRuta = "";
        apiService.getCities().then(function (cities) {
          $scope.ciudades = cities;
          cities.forEach(function (city) {
            city.fotosCatalogo = catalogPhotosByCityId[String(city.id)] || [];
          });
          if ($scope.ciudadSeleccionadaId && !cities.some(function (city) {
            return String(city.id) === String($scope.ciudadSeleccionadaId);
          })) {
            $scope.ciudadSeleccionadaId = null;
            $scope.seleccionarCiudadGestion();
          }
        }).catch(function (error) {
          $scope.errorCatalogosRuta = getErrorMessage(error);
        });
        apiService.getRouteTypes().then(function (types) {
          $scope.tiposRuta = types;
        }).catch(function (error) {
          $scope.errorCatalogosRuta = getErrorMessage(error);
        });
      }

      function loadRoutesByCity(cityId, selectedRouteId) {
        if (!cityId) return;
        var requestId = ++cityRoutesRequestId;
        $scope.cargandoRutasCiudad = true;
        $scope.errorRutasCiudad = "";
        apiService.getRoutesByCity(cityId).then(function (routes) {
          if (requestId !== cityRoutesRequestId ||
              String($scope.ciudadSeleccionadaId) !== String(cityId)) return;
          $scope.rutasCiudad = routes;
          var selectedRoute = selectedRouteId === null || selectedRouteId === undefined
            ? null
            : routes.filter(function (route) {
              return String(route.id) === String(selectedRouteId);
            })[0];
          $scope.seleccionarRutaGestion(selectedRoute || null);
        }).catch(function (error) {
          if (requestId === cityRoutesRequestId) {
            $scope.errorRutasCiudad = getErrorMessage(error);
          }
        }).finally(function () {
          if (requestId === cityRoutesRequestId) $scope.cargandoRutasCiudad = false;
        });
      }

      function loadStopsByRoute(routeId) {
        var requestId = ++routeStopsRequestId;
        $scope.cargandoParadasRuta = true;
        $scope.errorParadasRuta = "";
        apiService.getStopsByRoute(routeId).then(function (stops) {
          if (requestId !== routeStopsRequestId ||
              !$scope.rutaSeleccionada ||
              String($scope.rutaSeleccionada.id) !== String(routeId)) return;
          $scope.paradasRuta = stops.slice().sort(function (first, second) {
            var firstOrder = Number(first.orden);
            var secondOrder = Number(second.orden);
            if (!Number.isFinite(firstOrder)) firstOrder = Number.POSITIVE_INFINITY;
            if (!Number.isFinite(secondOrder)) secondOrder = Number.POSITIVE_INFINITY;
            return firstOrder - secondOrder;
          });
          updateRouteGalleryPhotos();
        }).catch(function (error) {
          if (requestId === routeStopsRequestId) {
            $scope.errorParadasRuta = getErrorMessage(error);
          }
        }).finally(function () {
          if (requestId === routeStopsRequestId) $scope.cargandoParadasRuta = false;
        });
      }

      function loadReviews(stop) {
        reviewRequestId += 1;
        var requestId = reviewRequestId;
        $scope.resenas = [];
        $scope.errorResenas = "";
        $scope.cargandoResenas = !!(stop && stop.id);
        if (!stop || !stop.id) return;

        apiService.getReviews(stop.id).then(function (reviews) {
          if (requestId === reviewRequestId) $scope.resenas = reviews;
        }).catch(function (error) {
          if (requestId === reviewRequestId) $scope.errorResenas = getErrorMessage(error);
        }).finally(function () {
          if (requestId === reviewRequestId) $scope.cargandoResenas = false;
        });
      }

      function loadNearbyRestaurants(stop) {
        restaurantRequestId += 1;
        var requestId = restaurantRequestId;
        var coordinates = getCoordinates(stop);
        $scope.restaurantes = [];
        $scope.cargandoRestaurantes = !!coordinates;
        $scope.errorRestaurantes = false;
        $scope.rutaRestaurante = null;
        $scope.cargandoRutaRestaurante = false;
        $scope.errorRutaRestaurante = false;
        if (restaurantLayer) restaurantLayer.clearLayers();
        if (routeLayer) routeLayer.clearLayers();
        if (!coordinates) return;

        nearbyPlacesService.getRestaurants(coordinates[0], coordinates[1]).then(function (places) {
          if (requestId !== restaurantRequestId) return;
          $scope.restaurantes = places;
          stop._restaurantsLoaded = true;
          updateRestaurantMarkers(places);
        }).catch(function () {
          if (requestId === restaurantRequestId) $scope.errorRestaurantes = true;
        }).finally(function () {
          if (requestId === restaurantRequestId) $scope.cargandoRestaurantes = false;
        });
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
        if (!response || !Number.isFinite(response.status)) {
          if (response && response.message) {
            return "No se pudieron procesar los destinos: " + response.message;
          }
          return "No se recibió una respuesta válida de la API.";
        }
        if (response.status <= 0) {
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
          loadNearbyRestaurants(null);
          loadReviews(null);
          return;
        }

        for (var index = 0; index < visibleStops.length; index += 1) {
          if ($scope.historiaSeleccionada &&
              visibleStops[index].id === $scope.historiaSeleccionada.id) {
            $scope.seleccionarHistoria(visibleStops[index]);
            return;
          }
        }
        $scope.seleccionarHistoria(visibleStops[0]);
      }

      function loadSiteImages() {
        var pending = $scope.paradas.filter(function (stop) {
          return !stop._galleryRequested;
        });
        if (!pending.length) return;

        loadPhotoCatalog().then(function () {
          var stopsNeedingFallback = [];
          pending.forEach(function (stop) {
            var catalogPhotos = catalogPhotosByStopId[String(stop.id)] || [];
            stop.galeriaCommons = catalogPhotos.slice(0, 8);
            stop.fotoCommons = stop.galeriaCommons[0] || null;
            stop._galleryRequested = true;
            stop._galleryLoading = catalogPhotos.length < 8;
            if (catalogPhotos.length < 8) stopsNeedingFallback.push(stop);
          });
          updateRouteGalleryPhotos();
          searchMissingSiteImages(stopsNeedingFallback);
        });
      }

      function loadPhotoCatalog() {
        if (photoCatalogPromise) return photoCatalogPromise;

        $scope.cargandoCatalogoFotos = true;
        photoCatalogPromise = apiService.getPhotoCatalog().then(function (catalog) {
          if (!catalog || !Array.isArray(catalog.ciudades)) {
            throw new Error("El manifiesto de fotos no contiene la lista de ciudades esperada.");
          }

          catalogPhotosByCityId = {};
          catalogPhotosByStopId = {};
          catalog.ciudades.forEach(function (city) {
            catalogPhotosByCityId[String(city.id)] = mapCatalogPhotos(city.fotos);
            (city.sitios || []).forEach(function (site) {
              if (site.id !== null && site.id !== undefined) {
                catalogPhotosByStopId[String(site.id)] = mapCatalogPhotos(site.fotos);
              }
            });
          });
          $scope.ciudades.forEach(function (city) {
            city.fotosCatalogo = catalogPhotosByCityId[String(city.id)] || [];
          });
          $scope.errorCatalogoFotos = "";
          return catalog;
        }).catch(function (error) {
          catalogPhotosByCityId = {};
          catalogPhotosByStopId = {};
          $scope.ciudades.forEach(function (city) {
            city.fotosCatalogo = [];
          });
          $scope.errorCatalogoFotos = getErrorMessage(error);
          return null;
        }).finally(function () {
          $scope.cargandoCatalogoFotos = false;
        });
        return photoCatalogPromise;
      }

      function mapCatalogPhotos(photos) {
        return (Array.isArray(photos) ? photos : []).map(function (photo) {
          var url = photo && apiService.getCatalogImageUrl(photo.url);
          if (!url) return null;
          return {
            url: url,
            page: photo.fuente || "",
            title: photo.titulo || "",
            author: photo.autor || "",
            license: photo.licencia || "",
            licenseUrl: photo.licenciaUrl || "",
            isRepresentative: photo.representativa === true
          };
        }).filter(Boolean);
      }

      function searchMissingSiteImages(pending) {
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
          var query = stop.nombre || stop.ruta && stop.ruta.nombre || "Colombia";
          var apiImage = [
            stop.imagen, stop.image, stop.foto, stop.imageUrl,
            route.imagen, route.image, route.foto, route.imageUrl
          ].filter(function (image) {
            return typeof image === "string" && image.trim();
          })[0];
          stop._galleryRequested = true;
          stop._galleryLoading = true;
          activeRequests += 1;

          apiService.searchCommonsImages(query).then(function (photos) {
            var gallery = (stop.galeriaCommons || []).slice();
            (photos || []).filter(function (photo) {
              return isRelevantPhoto(photo, stop.nombre);
            }).some(function (photo) {
              var duplicate = gallery.some(function (existing) {
                return existing.url === photo.url || (existing.page && existing.page === photo.page);
              });
              if (!duplicate && gallery.length < 8) gallery.push(photo);
              return gallery.length >= 8;
            });
            if (apiImage && gallery.length < 8) {
              gallery.push({
                url: apiImage,
                page: "",
                title: stop.nombre,
                isRepresentative: true
              });
            }
            stop.galeriaCommons = gallery;
            stop.fotoCommons = gallery.filter(function (photo) {
              return !photo.isRepresentative;
            })[0] || null;
            updateRouteGalleryPhotos();
          }).catch(function () {
            failedRequests += 1;
          }).finally(function () {
            stop._galleryLoading = false;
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
      $scope.$watch("regionActual", function (region, previousRegion) {
        if (region !== previousRegion) loadRoutes(region);
      });
      $scope.$on("$destroy", function () {
        if (map) map.remove();
      });

      $timeout(function () {
        initializeMap();
        loadStops();
        loadLanguages();
        loadRoutes($scope.regionActual);
        loadRouteCatalogs();
      });
    }
  ]);
})();
