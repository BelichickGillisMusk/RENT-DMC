/* Spanish stays on the page where the button was pressed. It does not open another page. */
(function () {
  const pages = {
    home: {
      call: "Llamar",
      text: "Texto #Ruby",
      email: "Correo",
      viewing: "Pedir una visita",
      photos: "Fotos",
      maint: "Mantenimiento",
      textus: "Texto #Ruby",
      rubycode: "Para rentar, el texto empieza con #Ruby. Quien vive aquí usa #RUBY y la unidad, como #RUBY105.",
      book: "Reservar una visita",
      h1: "Oakland a su puerta.<br>La Bahía al alcance.",
      sub: "Una base para caminar, cerca de salud, trabajo creativo y tecnología. Camine a Kaiser, Summit, BART MacArthur, cafés y Mosswood Park. Conexión a San Francisco, UC Berkeley, Pixar en Emeryville y el resto del Área de la Bahía.",
      connections: "BART a SF y Berkeley · Amtrak desde Emeryville a Sacramento y San José · I-580 e I-980 cerca",
      athome: "Siéntase en casa",
      easy: "Vivir en Oakland. Más fácil.",
      month: "Mes a mes · Una recámara · Un baño",
      extras: "Lo de todos los días.",
      laundry: "Lavandería en el edificio",
      laundryp: "Lavar y secar en casa",
      amazon: "Casilleros Amazon Hub",
      amazonp: "Recoger paquetes con facilidad",
      bikeh: "Cuarto de bicicletas con llave",
      bikep: "Guardar la bicicleta adentro",
      dogs: "Se aceptan perros",
      dogsp: "Traiga a su mejor amigo",
      patio: "Patio trasero",
      patiop: "Un poco de espacio afuera",
      parking: "Estacionamiento gratis en la calle",
      parkingp: "Aplican las restricciones publicadas",
      footnote: "El correo está junto al cuarto de bicicletas. Cocinas y electrodomésticos actualizados.",
      base: "Su base en el Este de la Bahía",
      luxury: "La ubicación es el lujo.",
      walk: "Camine a la salud, la comida y BART. Vaya en bicicleta al trabajo. Explore la costa. Vuelva a casa a Ruby.",
      map1: "Mapa: Esri, HERE, Garmin, USGS, colaboradores de OpenStreetMap y la comunidad GIS.",
      map2: "Créditos del mapa",
      map3: "Las marcas muestran lugares, no rutas de viaje.",
      gmaps: "Abrir Ruby en Google Maps ↗",
      clickdest: "Toque un destino abajo para ver rutas reales y el tiempo de viaje actual.",
      look: "Eche un vistazo",
      space: "Espacio para hacerlo suyo.",
      spacep: "Sala y recámara amplias, cocina y electrodomésticos actualizados, calefacción de gas, y un clóset grande junto a la sala.",
      step: "Entre a Ruby · Ver las 17 fotos",
      quote: "“La presión de la ducha no decepciona.”",
      tenant: "— Residente actual",
      unitnote: "Se muestra la unidad 105. Las fotos están ordenadas digitalmente; algunas incluyen montaje virtual. Los acabados pueden variar.",
      allphotos: "Ver las 17 fotos",
      watch: "Ver el recorrido de fotos",
      corridor: "Por el corredor de la calle 40.",
      shell: "Carga en Shellmound",
      shop: "Compras y comida",
      bart: "BART",
      food: "Comida y café",
      homeword: "CASA",
      illustrative: "Corredor ilustrativo, no un mapa de navegación. Use Google Maps para las rutas exactas.",
      health: "Salud",
      transit: "Tránsito y aeropuertos",
      evenings: "Tardes en Piedmont",
      moss: "Mañanas en Mosswood",
      forty: "Corredor de la calle 40",
      route: "Ver ruta ↗",
      dirs: "Direcciones ↗",
      explore: "Explorar ↗",
      bikeroute: "Ruta en bici ↗",
      shops: "Tiendas, comida y bebidas",
      sidewalk: "Comer en la banqueta",
      temescal: "Restaurantes y café en Temescal",
      uptown: "Comida y vida nocturna en Uptown",
      tesla: "Carga Tesla — Shellmound",
      travel: "El tiempo de viaje cambia según la ruta, la espera y el tráfico. Use los enlaces para las direcciones actuales.",
      sources: "Revisar los detalles del vecindario",
      bartlink: "Estación BART MacArthur y horarios",
      parks: "Parques de Oakland",
      sourcep: "Los tiempos de tránsito son de estación a estación y dependen del servicio. Deje tiempo para caminar a la estación y esperar el tren. Las amenidades y las condiciones del contrato las da el dueño.",
      room: "Espacio para vivir.",
      roomp: "Una recámara separada, un baño, áreas amplias y espacio para una oficina en casa o dos residentes. Renta flexible de mes a mes.",
      contactp: "Comuníquese para concertar una visita.",
      reqview: "Pedir una visita",
      visit: "Visitar, solicitar o hacer una pregunta",
      tour: "Consulta de visita y renta",
      app: "Pedir una solicitud",
      fair: "Vivienda justa y accesibilidad",
      privacy: "Aviso de privacidad",
      maintform: "Formulario de mantenimiento",
      portal: "Portal del residente",
      cal: "California es su patio.",
      see: "Venga a ver Ruby.",
      nurses: "Enfermeras de viaje, bienvenidas. Todo solicitante calificado es bienvenido.",
      help: "¿En qué podemos ayudar?",
      opt1: "Programar una visita",
      opt2: "Disponibilidad y precio",
      opt3: "Pedir una solicitud",
      opt4: "Pregunta de accesibilidad",
      name: "Nombre",
      contact: "Correo o teléfono",
      move: "Fecha preferida de entrada",
      occ: "Número de ocupantes",
      pets: "Mascotas / preguntas",
      send: "Redactar consulta de renta",
      opens: "Abre su aplicación de correo para que usted envíe la consulta.",
      footcount: "24 apartamentos de una recámara · Establecido en 1924",
      equal: "Igualdad de oportunidad de vivienda",
      priv: "Privacidad",
      fair2: "Vivienda justa",
      res: "Portal del residente",
      title: "Ruby en Mosswood — Apartamentos en Oakland"
    },
    gallery: {
      home: "Inicio y vecindario",
      tour: "Pedir una visita",
      call: "Llamar",
      text: "Texto #Ruby",
      maint: "Mantenimiento",
      inside: "Dentro de Ruby",
      h1: "Eche un vistazo.",
      lead: "Apartamentos de una recámara con cocinas actualizadas y áreas amplias.",
      prev: "Anterior",
      next: "Siguiente",
      note1: "Las fotos de un apartamento representativo fueron ordenadas y decoradas digitalmente. La decoración, los espejos, la ropa de cama, los muebles del comedor y la hiedra pueden ser montaje virtual. El lobby y el exterior muestran áreas comunes. La distribución y los acabados pueden variar.",
      note2: "Use las flechas, el teclado, o deslice la foto. Seleccione una foto para abrirla en tamaño completo.",
      pick: "Elija una foto",
      noscript: "Active JavaScript para usar el carrusel, o abra la lista de fotos.",
      video: "Un recorrido de fotos",
      download: "Descargar el recorrido de fotos",
      silent: "Recorrido de fotos en silencio, con textos. Ordenado digitalmente y con montaje virtual.",
      ask: "Preguntar por disponibilidad o una visita",
      equal: "Igualdad de oportunidad de vivienda",
      priv: "Privacidad",
      fair: "Vivienda justa",
      maintform: "Formulario de mantenimiento",
      title: "Fotos y recorrido | Ruby en Mosswood"
    }
  };

  const page = document.body && document.body.getAttribute("data-page");
  const pack = pages[page];
  if (!pack) return;
  const english = {};
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (!(key in english)) english[key] = el.textContent;
  });
  document.querySelectorAll("[data-i18n-html]").forEach((el) => {
    const key = el.getAttribute("data-i18n-html");
    if (!(key in english)) english[key] = el.innerHTML;
  });
  let lang = new URLSearchParams(location.search).get("lang") === "es" ? "es" : "en";

  function withLang(base) {
    const url = new URL(base, location.origin);
    if (lang === "es") url.searchParams.set("lang", "es");
    else url.searchParams.delete("lang");
    return url.pathname + url.search + url.hash;
  }

  function apply() {
    document.documentElement.lang = lang === "es" ? "es" : "en";
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      const next = lang === "es" ? pack[key] : english[key];
      if (next) el.textContent = next;
    });
    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const key = el.getAttribute("data-i18n-html");
      const next = lang === "es" ? pack[key] : english[key];
      if (next) el.innerHTML = next;
    });
    const title = lang === "es" ? pack.title : english.title;
    if (title) document.title = title;
    document.querySelectorAll("[data-page-lang]").forEach((btn) => {
      btn.textContent = lang === "es" ? "English" : "Español";
    });
    document.querySelectorAll("[data-lang-base]").forEach((a) => {
      a.setAttribute("href", withLang(a.getAttribute("data-lang-base")));
    });
    document.dispatchEvent(new Event("ruby-lang"));
  }

  document.querySelectorAll("[data-page-lang]").forEach((btn) => {
    btn.addEventListener("click", function (event) {
      event.preventDefault();
      lang = lang === "es" ? "en" : "es";
      const url = new URL(location.href);
      if (lang === "es") url.searchParams.set("lang", "es");
      else url.searchParams.delete("lang");
      history.replaceState(null, "", url.pathname + url.search + url.hash);
      apply();
    });
  });
  apply();
})();
