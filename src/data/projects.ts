import { type BilingualText } from "@/data/translations";

export interface Project {
  id: string;
  title: BilingualText;
  shortDescription: BilingualText;
  longDescription?: BilingualText;
  mediaType: "image" | "video" | "slideshow";
  imageUrl?: string;
  videoUrl?: string;
  /**
   * Still frame shown in the card for video projects. The video itself is only
   * fetched when the detail dialog opens, so this is what visitors actually
   * download on first paint — every video project should have one.
   */
  posterUrl?: string;
  slideshowUrls?: string[];
  mediaCaption?: BilingualText;
  tags: string[];
  category: "Web" | "Mobile" | "AI" | "Automation" | "Other";
  liveUrl?: string;
  githubUrl?: string;
  featured: boolean;
  startDate?: string;
  endDate?: string;
}

const createSlideUrls = (folder: string, indexes: number[]) =>
  indexes.map((index) => `/projects/slides/${folder}/${index}.webp`);

const barberiAppSlides = createSlideUrls(
  "barberiapp",
  Array.from({ length: 3 }, (_, i) => i + 1)
);

export const projectsData: Project[] = [
  // BEGIN DyangoTech demos
  {
    "id": "dyango-demo-barberia-deluxe-men",
    "title": {
      "es": "Deluxe Men",
      "en": "Deluxe Men"
    },
    "shortDescription": {
      "es": "Demo conceptual. Elige un corte por foto, consulta el precio y simula una reserva con tu barbero en Bogotá.",
      "en": "Concept demo. Choose a haircut from a photo, check prices and simulate a booking with your barber in Bogotá."
    },
    "longDescription": {
      "es": "Cada foto sugiere un servicio y un barbero. La agenda verifica la duración completa de la cita, conserva las elecciones compatibles al volver y libera el horario al cancelar. Si el navegador bloquea el almacenamiento, la reserva se mantiene en memoria durante la sesión de la página.",
      "en": "Each photo suggests a service and barber. The schedule checks the full appointment duration, preserves compatible choices when going back and frees the slot on cancellation. If browser storage is blocked, bookings remain in memory until the page reloads."
    },
    "mediaType": "image",
    "imageUrl": "/projects/images/dyango-demo-barberia-deluxe-men.png",
    "mediaCaption": {
      "es": "Portada de Deluxe Men con acceso a la galería de cortes y a la agenda",
      "en": "Deluxe Men homepage with links to haircut styles and booking"
    },
    "tags": [
      "HTML",
      "CSS",
      "JavaScript",
      "Playwright"
    ],
    "category": "Web",
    "liveUrl": "https://demos.dyangotech.com/barberia-deluxe-men/",
    "featured": false
  },
  {
    "id": "dyango-demo-cotizador-frio-andino",
    "title": {
      "es": "Frío Andino",
      "en": "Frío Andino"
    },
    "shortDescription": {
      "es": "Demo conceptual. Cotizador guiado en tres pasos con precio en vivo y una bandeja que convierte los mensajes de clientes en cotizaciones.",
      "en": "Concept demo. A three-step guided quote tool with live pricing and an inbox that turns customer messages into quotes."
    },
    "longDescription": {
      "es": "El cliente elige servicio, equipos y zona, y ve el total con descuento por volumen, urgencia, traslado e IVA, con cotización imprimible. En la vista del negocio, un motor de reglas lee mensajes de WhatsApp o correo, detecta servicio, cantidad, tipo de equipo, zona y urgencia, y prepara la cotización. Si falta un dato o el pedido está fuera del catálogo, sugiere una respuesta en vez de inventar un precio.",
      "en": "Customers pick service, units and area and see the total with volume discount, urgency, travel and VAT, plus a printable quote. In the business view, a rule engine reads WhatsApp or email messages, extracts service, quantity, unit type, area and urgency, and prepares the quote. When data is missing or the request is out of catalog, it suggests a reply instead of inventing a price."
    },
    "mediaType": "image",
    "imageUrl": "/projects/images/dyango-demo-cotizador-frio-andino.png",
    "mediaCaption": {
      "es": "Cotizador de Frío Andino con los tres pasos y el resumen del precio",
      "en": "Frío Andino quote tool with the three steps and the price summary"
    },
    "tags": [
      "HTML",
      "CSS",
      "JavaScript",
      "Node test runner",
      "Playwright"
    ],
    "category": "Automation",
    "liveUrl": "https://demos.dyangotech.com/cotizador-frio-andino/",
    "featured": false
  },
  {
    "id": "dyango-demo-colegio-nueva-generacion",
    "title": {
      "es": "Colegio Nueva Generación",
      "en": "Colegio Nueva Generación"
    },
    "shortDescription": {
      "es": "Demo conceptual. Las familias revisan la edad, los documentos, los costos y los cupos de cada grado, y agendan una visita al colegio.",
      "en": "Concept demo. Families check the age, documents, fees and openings for each grade, then book a school visit."
    },
    "longDescription": {
      "es": "El selector de grado comprueba la edad al 31 de marzo y sugiere el grado que corresponde. Cada grado muestra costos del primer año, pasos del proceso y una lista de documentos que se puede marcar. La agenda ofrece recorrido, jornada abierta o reunión con admisiones en hora de Bogotá, descuenta cupos por asistente, evita reservas duplicadas y entrega un plan con qué llevar y un evento de calendario.",
      "en": "The grade picker checks age as of March 31 and suggests the right grade. Each grade shows first-year fees, admission steps and a document checklist. The scheduler offers a guided tour, an open day or an admissions meeting in Bogotá time, subtracts seats per attendee, blocks duplicate bookings and returns a visit plan with what to bring and a calendar event."
    },
    "mediaType": "image",
    "imageUrl": "/projects/images/dyango-demo-colegio-nueva-generacion.png",
    "mediaCaption": {
      "es": "Página de admisiones del Colegio Nueva Generación con acceso a requisitos por grado y a la agenda de visitas",
      "en": "Colegio Nueva Generación admissions page with links to grade requirements and the visit scheduler"
    },
    "tags": [
      "HTML",
      "CSS",
      "JavaScript",
      "Node test runner",
      "Playwright"
    ],
    "category": "Web",
    "liveUrl": "https://demos.dyangotech.com/colegio-nueva-generacion/",
    "featured": false
  },
  {
    "id": "dyango-demo-mesa-de-origen",
    "title": {
      "es": "Mesa de Origen",
      "en": "Mesa de Origen"
    },
    "shortDescription": {
      "es": "Demo conceptual. Explora una carta colombiana, elige acompañamientos y compara el total al recoger o pedir a domicilio en Bogotá.",
      "en": "Concept demo. Browse a Colombian menu, choose your sides and compare pickup and delivery totals in Bogotá."
    },
    "longDescription": {
      "es": "La carta permite buscar por ingrediente, guardar favoritos y elegir acompañamientos. El carrito distingue dos versiones del mismo plato y recalcula el domicilio según la zona. Si el navegador bloquea el almacenamiento, el pedido sigue disponible hasta recargar. La confirmación es simulada.",
      "en": "Diners can search by ingredient, save favorites and choose sides. The cart keeps variations of a dish separate and recalculates delivery by neighborhood. If storage is blocked, the order remains available until reload. Checkout is simulated."
    },
    "mediaType": "image",
    "imageUrl": "/projects/images/dyango-demo-mesa-de-origen.png",
    "mediaCaption": {
      "es": "Carta de Mesa de Origen con lomo al fuego y filtros por categoría",
      "en": "Mesa de Origen menu featuring grilled tenderloin and category filters"
    },
    "tags": [
      "HTML",
      "CSS",
      "JavaScript",
      "Playwright"
    ],
    "category": "Web",
    "liveUrl": "https://demos.dyangotech.com/mesa-de-origen/",
    "featured": false
  },
  {
    "id": "dyango-demo-brujula-andina",
    "title": {
      "es": "Brújula Andina",
      "en": "Brújula Andina"
    },
    "shortDescription": {
      "es": "Demo conceptual. Compara hasta tres viajes por Colombia, elige la fecha de salida y arma la cotización con precio en vivo y anticipo.",
      "en": "Concept demo. Compare up to three trips across Colombia, pick a departure date and build a quote with a live price and deposit."
    },
    "longDescription": {
      "es": "Seis rutas con itinerario día a día, dificultad y cupos por salida. El comparador pone lado a lado precio, duración y altura, y el cotizador recalcula el total según temporada, viajeros, acomodación y extras, con anticipo del 30 %. Las cotizaciones quedan guardadas en el navegador con vencimiento, se pueden copiar como mensaje o imprimir en PDF. Ilustraciones propias y sin servicios externos.",
      "en": "Six routes with day-by-day itineraries, difficulty and seats per departure. The comparison puts price, length and altitude side by side, and the quote recalculates the total by season, travelers, room type and extras, with a 30% deposit. Quotes are saved in the browser with an expiry date and can be copied as a message or printed to PDF. Original illustrations, no external services."
    },
    "mediaType": "image",
    "imageUrl": "/projects/images/dyango-demo-brujula-andina.png",
    "mediaCaption": {
      "es": "Portada de Brújula Andina con el titular para comparar rutas y la lista de próximas salidas desde Bogotá",
      "en": "Brújula Andina home page with the compare-routes headline and upcoming departures from Bogotá"
    },
    "tags": [
      "HTML",
      "CSS",
      "JavaScript",
      "Playwright"
    ],
    "category": "Web",
    "liveUrl": "https://demos.dyangotech.com/brujula-andina/",
    "featured": false
  },
  {
    "id": "dyango-demo-inmobiliaria-umbral",
    "title": {
      "es": "Inmobiliaria Umbral",
      "en": "Inmobiliaria Umbral"
    },
    "shortDescription": {
      "es": "Demo conceptual. Compara hasta tres viviendas en Bogotá, revisa cuánto pagarías con administración y agenda una visita simulada.",
      "en": "Concept demo. Compare up to three homes in Bogotá, check rent including building fees and schedule a simulated viewing."
    },
    "longDescription": {
      "es": "El catálogo conserva los filtros al pasar de la lista al mapa ilustrativo. Para arriendos suma la administración y para compras calcula una cuota con tasa editable. La agenda usa la hora de Bogotá, evita cruces y permite cancelar. Playwright verifica que cada columna quede visible al navegar con teclado.",
      "en": "Filters carry over between the list and the illustrative map. Rent totals include building fees, while buyers can estimate monthly payments at an adjustable interest rate. The scheduler uses Bogotá time, prevents overlaps and supports cancellations. Playwright checks that keyboard navigation keeps each comparison column in view."
    },
    "mediaType": "image",
    "imageUrl": "/projects/images/dyango-demo-inmobiliaria-umbral.png",
    "mediaCaption": {
      "es": "Buscador de Umbral y viviendas en Rosales, Cedritos y Chicó",
      "en": "Umbral search and homes in Rosales, Cedritos and Chicó"
    },
    "tags": [
      "HTML",
      "CSS",
      "JavaScript",
      "Playwright",
      "axe-core"
    ],
    "category": "Web",
    "liveUrl": "https://demos.dyangotech.com/inmobiliaria-umbral/",
    "featured": false
  },
  {
    "id": "dyango-demo-taller-motor-norte",
    "title": {
      "es": "Taller Motor Norte",
      "en": "Taller Motor Norte"
    },
    "shortDescription": {
      "es": "Demo conceptual. Pon el kilometraje de tu carro, mira qué mantenimiento le toca y cuánto cuesta, y agenda una entrada simulada al taller.",
      "en": "Concept demo. Enter your car's mileage, see which maintenance is due and what it costs, then schedule a simulated drop-off."
    },
    "longDescription": {
      "es": "El kilometraje, la carrocería y el motor deciden qué trabajos tocan y cuánto suman. Una radiografía del carro, modelado en 3D para la demo, enlaza cada pieza con su trabajo. La agenda reparte los carros en tres elevadores sin cruces, salta domingos y festivos, y avisa del pico y placa de Bogotá. El taller cambia el estado y el cliente lo ve en su solicitud. Los datos se quedan en el navegador.",
      "en": "Mileage, body type and engine determine which jobs are due and the total price. An X-ray view of the car, modeled in 3D for this demo, links each part to its job. The scheduler assigns cars to three lifts without overlaps, skips Sundays and public holidays, and flags Bogotá's license plate driving restrictions. When the shop updates a job's status, the customer sees it in their request. Data stays in the browser."
    },
    "mediaType": "image",
    "imageUrl": "/projects/images/dyango-demo-taller-motor-norte.png",
    "mediaCaption": {
      "es": "Portada de Motor Norte con un automóvil rojo y un odómetro en 82.000 km",
      "en": "Motor Norte home page with a red sedan and an odometer reading 82,000 km"
    },
    "tags": [
      "HTML",
      "CSS",
      "JavaScript",
      "Blender",
      "Playwright",
      "axe-core"
    ],
    "category": "Web",
    "liveUrl": "https://demos.dyangotech.com/taller-motor-norte/",
    "featured": false
  },
  {
    "id": "dyango-demo-casa-forma",
    "title": {
      "es": "Estudio Casa Forma",
      "en": "Estudio Casa Forma"
    },
    "shortDescription": {
      "es": "Demo conceptual. Encuentra una clase con cupo, escoge tu cama en la sala y recibe un pase de prueba para guardar en el calendario.",
      "en": "Concept demo. Find a class with open spots, choose your reformer in the room, and get a sample pass to save to your calendar."
    },
    "longDescription": {
      "es": "El horario se filtra por tipo de clase, nivel, hora, instructor y cupo. La sala se ve desde arriba y cada persona escoge su cama o colchoneta. Si la clase está llena, entra a una lista de espera. El comparador de planes calcula qué opción cuesta menos según las clases por semana. El estudio ve la ocupación y marca la llegada. La figura y la sala se modelaron en 3D para la demo. Los datos se quedan en el navegador.",
      "en": "The schedule filters by class type, level, time, instructor and availability. The room is shown from above, and each person picks a reformer or mat. If a class is full, they can join a waitlist. The plan comparison works out the cheapest option based on classes per week. The studio sees occupancy and checks people in. The figure and room were modeled in 3D for this demo. Data stays in the browser."
    },
    "mediaType": "image",
    "imageUrl": "/projects/images/dyango-demo-casa-forma.png",
    "mediaCaption": {
      "es": "Portada de Casa Forma con una figura 3D que hace pilates sobre una cama de madera",
      "en": "Casa Forma home page with a 3D figure doing pilates on a wooden reformer"
    },
    "tags": [
      "HTML",
      "CSS",
      "JavaScript",
      "Blender",
      "Playwright",
      "axe-core"
    ],
    "category": "Web",
    "liveUrl": "https://demos.dyangotech.com/casa-forma/",
    "featured": false
  },
  {
    "id": "dyango-demo-hotel-patio-alto",
    "title": {
      "es": "Hotel Patio Alto",
      "en": "Hotel Patio Alto"
    },
    "shortDescription": {
      "es": "Demo conceptual. Escoge una ventana encendida del patio, mira cuánto vale cada noche y aparta una habitación de prueba.",
      "en": "Concept demo. Pick a lit window in the courtyard, see what each night costs, and make a sample room booking."
    },
    "longDescription": {
      "es": "Las ventanas encendidas son las habitaciones libres en las fechas escogidas. El precio se muestra noche por noche según la temporada, con extras, tarifa e IVA, y la demo avisa si llegar otro día cuesta menos. Se comparan hasta tres habitaciones dibujadas a la misma escala. El hotel ve su ocupación en un tablero y ajusta las tarifas por temporada. El patio y las habitaciones se modelaron en 3D para la demo. Los datos se quedan en el navegador.",
      "en": "Lit windows are the rooms available on the chosen dates. Prices are shown night by night based on the season, with extras, rate type and tax, and the demo points out when arriving on another day costs less. Up to three rooms can be compared, drawn to the same scale. The hotel sees its occupancy on a board and adjusts seasonal rates. The courtyard and rooms were modeled in 3D for this demo. Data stays in the browser."
    },
    "mediaType": "image",
    "imageUrl": "/projects/images/dyango-demo-hotel-patio-alto.png",
    "mediaCaption": {
      "es": "Portada de Hotel Patio Alto con un patio colonial al anochecer y las ventanas de las habitaciones libres encendidas",
      "en": "Hotel Patio Alto home page with a colonial courtyard at dusk and the windows of available rooms lit up"
    },
    "tags": [
      "HTML",
      "CSS",
      "JavaScript",
      "Blender",
      "Playwright",
      "axe-core"
    ],
    "category": "Web",
    "liveUrl": "https://demos.dyangotech.com/hotel-patio-alto/",
    "featured": false
  },
  // END DyangoTech demos
  {
    id: "proj-1",
    title: {
      es: "Dislipidemias App",
      en: "Dislipidemias App",
    },
    shortDescription: {
      es: "App Android en Kotlin que estima el riesgo de padecer dislipidemia a partir de los datos del usuario y ofrece información para su prevención y tratamiento.",
      en: "Android app built with Kotlin that estimates the user's risk of dyslipidemia from their data and provides guidance on prevention and treatment.",
    },
    longDescription: {
      es: "La dislipidemia suele pasar desapercibida hasta que aparecen complicaciones. Desarrollé una app móvil que recoge los datos del usuario, calcula una estimación de riesgo y la acompaña de contenido educativo sobre hábitos, prevención y tratamiento, con una interfaz pensada para personas sin conocimientos médicos.",
      en: "Dyslipidemia often goes unnoticed until complications appear. I built a mobile app that collects the user's data, calculates a risk estimate, and pairs it with educational content on habits, prevention, and treatment, in an interface designed for people without medical knowledge.",
    },
    mediaType: "image",
    imageUrl: "/projects/images/dislipidemiasapp-mockup3.webp",
    tags: ["Kotlin", "Android"],
    category: "Mobile",
    featured: true,
  },
  {
    id: "proj-3",
    title: {
      es: "Capa de interoperabilidad para Navega Seguro",
      en: "Interoperability Layer for Navega Seguro",
    },
    shortDescription: {
      es: "API en Node.js que consume los datos marítimos y oceanográficos de las costas colombianas publicados por Navega Seguro y los expone como JSON limpio y reutilizable.",
      en: "Node.js API that consumes the maritime and oceanographic data on the Colombian coasts published by Navega Seguro and exposes it as clean, reusable JSON.",
    },
    longDescription: {
      es: "La información de Navega Seguro no estaba disponible en un formato que otros sistemas pudieran consumir directamente. Construí una capa de interoperabilidad que obtiene esos datos, los normaliza y los publica mediante endpoints REST en JSON, para que otras aplicaciones puedan integrarlos sin depender de la fuente original.",
      en: "Navega Seguro's data was not available in a format other systems could consume directly. I built an interoperability layer that retrieves that data, normalizes it, and publishes it through JSON REST endpoints, so other applications can integrate it without depending on the original source.",
    },
    mediaType: "image",
    imageUrl: "/projects/images/capa-de-interoperablidad-img.webp",
    tags: ["Node.js", "REST API", "JSON"],
    category: "Web",
    featured: false,
  },
  {
    id: "proj-7",
    title: {
      es: "ClinReport AI",
      en: "ClinReport AI",
    },
    shortDescription: {
      es: "Plataforma full-stack para clínicas y consultorios psicológicos que centraliza la información de pacientes y genera informes asistidos por IA, con Django/DRF y React con TypeScript.",
      en: "Full-stack platform for clinics and psychology practices that centralizes patient information and generates AI-assisted reports, built with Django/DRF and React with TypeScript.",
    },
    longDescription: {
      es: "Redactar informes clínicos consume mucho tiempo y exige manejar datos especialmente sensibles. Construí el backend con Django REST Framework y el frontend con React y TypeScript, integré la API de OpenAI para proponer borradores de informes que el profesional revisa antes de emitirlos, cifré los datos sensibles y aislé la información por clínica para que cada organización solo acceda a lo suyo.",
      en: "Writing clinical reports takes a lot of time and involves particularly sensitive data. I built the backend with Django REST Framework and the frontend with React and TypeScript, integrated the OpenAI API to draft reports that the professional reviews before issuing them, encrypted sensitive data, and isolated information per clinic so each organization only accesses its own.",
    },
    mediaType: "video",
    videoUrl: "/projects/videos/clinReportAI-video.mp4",
    posterUrl: "/projects/posters/clinreport-ai.webp",
    tags: ["Django", "Django REST Framework", "Python", "React", "TypeScript", "OpenAI API"],
    category: "AI",
    featured: true,
  },
  {
    id: "proj-8",
    title: {
      es: "AppControlHorarios",
      en: "AppControlHorarios",
    },
    shortDescription: {
      es: "Plataforma web para el control de la jornada laboral: registra entradas, salidas y descansos, y calcula en tiempo real el tiempo neto trabajado.",
      en: "Web platform for tracking working hours: it records clock-ins, clock-outs, and breaks, and calculates net worked time in real time.",
    },
    longDescription: {
      es: "Llevar el registro de horas a mano genera errores y discusiones sobre el tiempo trabajado. Desarrollé la aplicación con Vite y JavaScript sobre Supabase (PostgreSQL), con dos vistas: un panel donde cada empleado marca su jornada y un panel de administración para revisar los registros y tener trazabilidad de cada movimiento.",
      en: "Tracking hours by hand leads to errors and disputes over time worked. I built the app with Vite and JavaScript on Supabase (PostgreSQL), with two views: a dashboard where each employee logs their day and an admin panel to review records with full traceability of every entry.",
    },
    mediaType: "video",
    videoUrl: "/projects/videos/ControlHorarios-Video.mp4",
    posterUrl: "/projects/posters/control-horarios.webp",
    tags: ["Vite", "JavaScript", "Supabase", "PostgreSQL"],
    category: "Web",
    featured: true,
  },
  {
    id: "proj-9",
    title: {
      es: "MyContabilidadApp",
      en: "MyContabilidadApp",
    },
    shortDescription: {
      es: "Gestor de finanzas personales con dashboards, KPIs en tiempo real y metas de ahorro, construido con React, TypeScript y Supabase.",
      en: "Personal finance manager with dashboards, real-time KPIs, and savings goals, built with React, TypeScript, and Supabase.",
    },
    longDescription: {
      es: "La idea era ver de un vistazo en qué se va el dinero y cuánto falta para cada meta de ahorro. Construí la app con React y TypeScript sobre Supabase, con gráficas en Recharts para ingresos, gastos y evolución del ahorro, y la desplegué en Vercel. El foco estuvo en que los números se entiendan sin esfuerzo.",
      en: "The goal was to see at a glance where the money goes and how far each savings goal is. I built the app with React and TypeScript on Supabase, with Recharts graphs for income, expenses, and savings progress, and deployed it on Vercel. The focus was on making the numbers effortless to read.",
    },
    mediaType: "video",
    videoUrl: "/projects/videos/MyAccountingApp-Video.mp4",
    posterUrl: "/projects/posters/my-accounting-app.webp",
    tags: ["React", "TypeScript", "CSS", "Supabase", "Recharts", "Lucide", "Vercel"],
    category: "Web",
    featured: true,
  },
  {
    id: "proj-10",
    title: {
      es: "SprintApp",
      en: "SprintApp",
    },
    shortDescription: {
      es: "App empresarial en Power Apps para gestionar proyectos por sprints: productos, tareas y seguimiento por usuario, con flujos de Power Automate sobre SQL y Dataverse.",
      en: "Enterprise Power Apps application for sprint-based project management: products, tasks, and per-user tracking, with Power Automate flows on SQL and Dataverse.",
    },
    longDescription: {
      es: "El equipo necesitaba un único lugar para planificar los sprints y saber quién trabaja en qué. Desarrollé la aplicación en Power Apps con datos en SQL y Dataverse, y automaticé con Power Automate los pasos repetitivos del proceso, de modo que el seguimiento por usuario y por producto quedara centralizado en una sola herramienta.",
      en: "The team needed a single place to plan sprints and know who is working on what. I built the application in Power Apps with data in SQL and Dataverse, and used Power Automate to automate the repetitive steps of the process, so tracking by user and by product lives in one tool.",
    },
    mediaType: "image",
    imageUrl: "/projects/images/sprintapp-dashboard.webp",
    tags: ["Power Apps", "Power Automate", "SQL", "Dataverse"],
    category: "Automation",
    featured: true,
  },
  {
    id: "proj-11",
    title: {
      es: "Sistema de alertas automatizadas",
      en: "Automated Alerting System",
    },
    shortDescription: {
      es: "Sistema en Python que consulta SQL Server, genera gráficas y reportes en Excel por cliente y los envía automáticamente por correo y Microsoft Teams a clientes de varios países.",
      en: "Python system that queries SQL Server, generates per-client charts and Excel reports, and delivers them automatically by email and Microsoft Teams to clients in several countries.",
    },
    longDescription: {
      es: "Los clientes debían recibir reportes periódicos de infracciones y prepararlos a mano tomaba tiempo y generaba errores. Desarrollé en Python un proceso que consulta la base de datos, genera las gráficas y el Excel de cada cliente con pandas y matplotlib, y los entrega por correo y Teams según un calendario. Los destinatarios por país se gestionan en una app que migré de Power Apps a Google Apps Script y Google Sheets, sincronizada con SQL Server. Es un sistema interno de empresa, por eso se muestra un diagrama del flujo en lugar de capturas.",
      en: "Clients needed periodic infraction reports, and building them by hand was slow and error-prone. I built a Python process that queries the database, generates each client's charts and Excel file with pandas and matplotlib, and delivers them by email and Teams on a schedule. Recipients by country are managed in an app I migrated from Power Apps to Google Apps Script and Google Sheets, synced with SQL Server. It is an internal company system, so a flow diagram is shown instead of screenshots.",
    },
    mediaType: "image",
    imageUrl: "/projects/images/alert-system.webp",
    tags: ["Python", "SQL Server", "pandas", "matplotlib", "Google Apps Script", "Google Sheets", "Microsoft Teams"],
    category: "Automation",
    featured: false,
  },
  {
    id: "proj-12",
    title: {
      es: "BarberiAPP Landing Page",
      en: "BarberiAPP Landing Page",
    },
    shortDescription: {
      es: "Landing page para una barbería construida con Next.js y Tailwind CSS, pensada para mostrar los servicios y el estilo de la marca y atraer clientes.",
      en: "Landing page for a barbershop built with Next.js and Tailwind CSS, designed to showcase its services and brand style and attract clients.",
    },
    longDescription: {
      es: "Una barbería compite sobre todo por imagen, así que la web tenía que transmitir el estilo del negocio desde el primer vistazo. La construí con Next.js, React, TypeScript y Tailwind CSS, organizada en secciones orientadas a la conversión: servicios, estilo del local y una llamada clara a contactar.",
      en: "A barbershop competes mostly on image, so the site had to convey the business's style at first glance. I built it with Next.js, React, TypeScript, and Tailwind CSS, organized into conversion-focused sections: services, the shop's style, and a clear call to get in touch.",
    },
    mediaType: "slideshow",
    imageUrl: barberiAppSlides[0],
    slideshowUrls: barberiAppSlides,
    tags: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    category: "Web",
    featured: true,
  },
  {
    id: "proj-13",
    title: {
      es: "DyangoTech",
      en: "DyangoTech",
    },
    shortDescription: {
      es: "Sitio web de DyangoTech, el estudio que fundé en 2026 para llevar automatización, software a medida, agentes de IA y páginas web a pymes.",
      en: "Website for DyangoTech, the studio I founded in 2026 to bring automation, custom software, AI agents, and websites to small and mid-sized businesses.",
    },
    longDescription: {
      es: "Fundé DyangoTech para ofrecer a pymes lo que hago en entornos corporativos: automatizar procesos, construir herramientas a medida e integrar Microsoft 365 y Google Workspace. Diseñé y desarrollé el sitio de principio a fin: posicionamiento de la oferta, catálogo de servicios, proyectos y planes, versión bilingüe, SEO y publicación en GitHub Pages con dominio propio.",
      en: "I founded DyangoTech to offer small and mid-sized businesses what I do in corporate environments: process automation, custom tools, and Microsoft 365 and Google Workspace integrations. I designed and built the site end to end: offer positioning, service catalog, projects and plans, a bilingual version, SEO, and deployment on GitHub Pages with a custom domain.",
    },
    mediaType: "image",
    imageUrl: "/projects/images/dyangotech.webp",
    tags: ["HTML", "CSS", "JavaScript", "SEO", "GitHub Pages"],
    category: "Web",
    featured: false,
  },
];
