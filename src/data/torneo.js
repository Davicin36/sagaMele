// ============================================================================
//  CONTENIDO DE LA WEB — edita aquí y la web se actualiza sola.
//  - Textos, listas, horarios, premios, organizadores… todo sale de este archivo.
//  - Las imágenes viven en /public/img, el vídeo en /public/video y los PDF en /public/bases.
//  - En los textos puedes usar **negrita**.
//  - Contenido adaptado a las bases v1.0 (12.2026), con 5 rondas y 5 escenarios.
// ============================================================================

export const torneo = {
  nombre: 'Grand Melee',
  subtitulo: 'SAGA España',
  edicion: '2027',
  lema: 'Los hombres que vengan a esta batalla no caerán en el olvido.',
  inicio: '2027-05-29T09:00:00+02:00', // para la cuenta atrás (hora de Madrid)
  fechasTexto: '29 y 30 de mayo de 2027',
  email: 'holaSAGAspain@gmail.com',
  // Inscripción:
  //  - Mientras basesPublicadas sea false, los botones de inscripción abren el formulario.
  //  - Con las bases publicadas, llevan a Gestión de Torneos ("url") si abierta es true;
  //    si abierta es false, muestran la página "Inscripciones aún no disponibles" (#registro).
  inscripcion: {
    formularioUrl: 'https://forms.gle/mXBthENtckEwxxRm6', // enlace del formulario que figura en las bases
    abierta: false,
    url: 'https://forms.gle/mXBthENtckEwxxRm6',
    titulo: 'Las inscripciones aún no están abiertas',
    parrafos: [
      'Todavía no es posible registrarse desde la web. Estamos preparando el torneo en **Gestión de Torneos** y abriremos las inscripciones en cuanto esté listo.',
      'Lo anunciaremos aquí, en la sección de Novedades. Mientras tanto, ve reuniendo a tus dos compañeros de armas.',
    ],
    recordatorio: [
      'Máximo **14 equipos** de 3 jugadores.',
      'Inscripción: **100 € por equipo de tres** (incluye la comida del sábado: bocatas y bebidas).',
      'Cada equipo elige un **capitán**, que será su representante.',
      'Solicitudes confirmadas **por orden de llegada**; después, lista de espera.',
      'Plazo hasta el **viernes 22 de enero de 2027** o hasta completar el aforo.',
    ],
  },
  gestionTorneosUrl: 'https://www.gestionatustorneos.es/',
  datosClave: [
    { etiqueta: 'Fechas', valor: '29 – 30 mayo 2027' },
    { etiqueta: 'Formato', valor: 'Equipos de 3' },
    { etiqueta: 'Partidas', valor: '5 por jugador' },
    { etiqueta: 'Plazas', valor: '14 equipos' },
    { etiqueta: 'Inscripción', valor: '100 € / equipo' },
    { etiqueta: 'Lugar', valor: 'Goblintrader Central, Fuenlabrada' },
  ],
}

// Botones de las bases en la sección Bases de la portada: ver online y descargar el PDF.
// Los PDF se generan desde la página de bases con "pnpm pdf" (ver scripts/generar-pdf.mjs).
export const descargasBases = [
  { idioma: 'es', texto: 'Bases en castellano', online: '#bases-es', pdf: 'bases/Bases_GMS_2027_ES.pdf' },
  { idioma: 'en', texto: 'Rules pack in English', online: '#bases-en', pdf: 'bases/Bases_GMS_2027_EN.pdf' },
]

export const intro = {
  cita: 'Si alguna vez cuentan mi historia, que digan que caminé con gigantes. Los hombres se levantan y caen como el trigo de invierno, pero estos nombres nunca morirán.',
  titulo: '¡Forja tu destino en el gran torneo anual por equipos de SAGA España!',
  parrafos: [
    'Las eras de la historia vuelven a rugir sobre el campo de batalla. **Tres guerreros, tres épocas, un solo equipo.**',
    'Reúne una escuadra de tres jugadores y enfréntate a otros clanes por el honor, la fortuna y la gloria eterna.',
  ],
  llamada: '¿Estás listo para escribir tu nombre en la historia?',
}

export const epocas = [
  {
    nombre: 'Antigüedad',
    arma: 'Blande la falcata',
    texto: 'Revive la gloria de Alejandro, el genio militar de Aníbal y la brillante ambición de César.',
    libros: ['Edad de Alejandro', 'Edad de Aníbal', 'Edad de los Césares'],
    img: 'img/romano.jpg',
  },
  {
    nombre: 'Edad Oscura',
    arma: 'Blande el seax y el hacha',
    texto: 'Defiende tus tierras en tiempos de invasiones o desata la furia de Odín.',
    libros: ['Edad de las Invasiones', 'Edad de los Vikingos'],
    img: 'img/vikingo.jpg',
  },
  {
    nombre: 'Edad Media',
    arma: 'Blande la espada',
    texto: 'Marcha bajo la cruz o la media luna en las Cruzadas, o cabalga con la noble caballería.',
    libros: ['Edad de las Cruzadas', 'Edad de la Caballería'],
    img: 'img/templario.jpg',
  },
]

// Mostrar el vídeo en la web: true se ve, false se oculta.
export const videoVisible = false

export const video = {
  titulo: 'La historia vuelve a librarse sobre la mesa',
  src: 'video/trailer.mp4',
  poster: 'video/trailer-poster.jpg',
}

export const horario = {
  aviso: 'Os pedimos puntualidad para que todas las rondas comiencen a la hora prevista.',
  dias: [
    {
      dia: 'Sábado 29 de mayo',
      horas: '9:00 – 19:00',
      eventos: [
        { franja: 'Mañana', texto: 'Llegada, registro, bienvenida y emparejamientos', detalle: '09:00 – 09:30' },
        { texto: 'Ronda 1 · 6 puntos', detalle: '09:30 – 12:00 · 2 h 30 min' },
        { texto: 'Cruces y emparejamientos', detalle: '12:00 – 12:15' },
        { texto: 'Ronda 2 · 6 puntos', detalle: '12:15 – 14:45 · 2 h 30 min' },
        { texto: 'Comida (bocadillos por encargo) y "Armies on Parade": exposición y votación de pintura', detalle: '14:45 – 15:45' },
        { franja: 'Tarde', texto: 'Ronda 3 · 6 puntos', detalle: '15:45 – 18:15 · 2 h 30 min' },
        { texto: 'Warlord Invisible (opcional)', detalle: '18:15 – 19:00' },
        { texto: 'Cena de confraternización (opcional)' },
      ],
    },
    {
      dia: 'Domingo 30 de mayo',
      horas: '9:00 – 15:15',
      eventos: [
        { texto: 'Llegada de los jugadores', detalle: '09:00 – 09:15' },
        { texto: 'Ronda 4 · 6 puntos', detalle: '09:15 – 11:45 · 2 h 30 min' },
        { texto: 'Cruces y emparejamientos', detalle: '11:45 – 12:00' },
        { texto: 'Ronda 5 · 6 puntos', detalle: '12:00 – 14:30 · 2 h 30 min' },
        { texto: 'Entrega de premios', detalle: '14:30 – 15:15' },
      ],
    },
  ],
  nota: {
    titulo: '¿Cómo son las partidas?',
    texto: 'Cinco rondas, todas a **6 puntos** y de **2 h 30 min** como máximo, con **cinco escenarios** elegidos por la organización (uno por ronda). Cada jugador elige sus unidades de una lista de 7 puntos (**6 + 1 de mercenarios**).',
  },
}

// Mostrar las bases en la web. Con false se ve "Próximamente bases" y se ocultan
// también el horario, los premios (con el Warlord Invisible) y las preguntas frecuentes.
export const basesPublicadas = true

// Las bases (texto completo en castellano e inglés) están en src/data/bases.js.

export const premios = {
  intro: 'Toda la recaudación se destina a premios y a los gastos de organización del torneo.',
  categorias: [
    { icono: '🥇', titulo: 'Campeones', texto: 'Primer equipo de la clasificación general (oro): Campeones de España de SAGA.' },
    { icono: '🥈', titulo: 'Subcampeones', texto: 'Segundo equipo (plata).' },
    { icono: '🥉', titulo: 'Terceros', texto: 'Tercer equipo (bronce).' },
    { icono: '🥄', titulo: 'Cuchara de Palo', texto: 'Para el último equipo clasificado.' },
    { icono: '🎨', titulo: 'Armies on Parade', texto: 'Tres premios de pintura (oro, plata y bronce) para todas las épocas juntas. El sábado de 14:45 a 15:45, durante la comida, cada jugador vota a tres bandas distintas: oro (3 puntos), plata (2) y bronce (1). Se valora la banda completa.' },
    { icono: '💀', titulo: 'Mata Warlords', texto: 'En cada época, el jugador con más warlords eliminados (no cuentan otros héroes). Desempatan los puntos de masacre.' },
    { icono: '🩸', titulo: 'Sanguinario', texto: 'En cada época, el jugador con más puntos de masacre. Desempatan los warlords eliminados.' },
  ],
}

export const warlordInvisible = {
  titulo: 'El Warlord Invisible',
  texto: [
    'Participación voluntaria. Trae una miniatura de **señor de la guerra de SAGA** de cualquier época, a pie o a caballo, pintada por completo y apta para jugar. No se admiten miniaturas de fantasía ni piezas que no puedan usarse en partida.',
    'La organización te emparejará con otro participante: regalarás tu miniatura y recibirás otra pintada por otro jugador. **El intercambio es definitivo.** Se celebra el sábado de 18:15 a 19:00, al terminar la tercera ronda.',
  ],
  email: 'holaSAGAspain@gmail.com',
}

// Organizadores. "img" es su retrato de guerrero. "apodo" es opcional y sale bajo el nombre.
export const organizadores = {
  titulo: 'Equipo Gran Melee España',
  texto: 'Un equipo repartido en tres países con una misma batalla en mente.',
  fotoGrupo: 'img/equipo-guerreros-titulo.jpg',
  fotoReal: 'img/equipo-real.jpg',
  miembros: [
    {
      nombre: 'Aitor "Syberia"',
      rol: 'Organización principal',
      bio: 'Jugador veterano y uno de los pilares de la comunidad española de SAGA, siempre dispuesto a debatir facciones y aconsejar sobre bandas. Ha reunido al equipo organizador y también competirá: «¡Para eso me lancé a organizarla, para poder jugarla y ganarla!»',
      img: 'img/vikingo.jpg',
    },
    {
      nombre: 'Miguel "Macklaw"',
      rol: 'Coordinación del proyecto',
      bio: 'Desde Eindhoven, en los Países Bajos, coordina la logística y mantiene en contacto a un equipo repartido entre tres países. También participará como jugador en el torneo.',
      img: 'img/romano.jpg',
    },
    {
      nombre: 'Alfredo Carda "Euromonkey"',
      apodo: 'El duque del amor',
      rol: 'Coordinación editorial',
      bio: 'Trabaja en las instituciones de la Unión Europea en Bruselas. Se ocupa de la redacción de las bases y de las cuestiones normativas. También ha impulsado iniciativas como Armies on Parade.',
      img: 'img/caballero.jpg',
    },
    {
      nombre: 'David "Rocas"',
      rol: 'Desarrollo web',
      bio: 'Diseñó Gestión de Torneos, la plataforma que usamos para registrar las bandas, organizar los cruces y publicar la clasificación. Como jugador veterano, conoce bien el reto de llevar a la victoria a las bandas más difíciles de cada época.',
      img: 'img/templario.jpg',
    },
    {
      nombre: 'Ángel "Gakis"',
      rol: 'Jefe de árbitros',
      bio: 'Ha organizado ligas de SAGA en el Club 7.º Grado de Madrid y torneos narrativos en Freak Wars y 7G, ¡incluso con trirremes romanos! En esta edición deja los dados a un lado para dedicarse al arbitraje.',
      img: 'img/hoplita.jpg',
    },
  ],
}

export const sede = {
  nombre: 'Goblintrader Central',
  direccion: 'Calle Almanzor 10, 28944 Fuenlabrada, Madrid',
  mapaUrl: 'https://maps.app.goo.gl/G6hApcELB2DCjecZA',
  mapaEmbed: 'https://maps.google.com/maps?q=Calle%20Almanzor%2010%2C%2028944%20Fuenlabrada&z=15&output=embed',
}

// Mostrar la sección de Novedades: true se ve, false se oculta.
export const noticiasVisibles = true

// Novedades: añade una entrada ARRIBA cada vez que haya algo nuevo.
export const noticias = [
  {
    fecha: '2026-12-22',
    titulo: 'Bases actualizadas (v1.0)',
    texto: 'Nueva versión de las bases: **cinco rondas a 6 puntos** con cinco escenarios (sin partidas Blitz), Armies on Parade el sábado durante la comida y fecha límite de FAQ el 23 de mayo. Consúltalas en la sección **Bases**.',
  },
  {
    fecha: '2026-12-17',
    titulo: '¡Bases definitivas publicadas!',
    texto: 'Ya están disponibles las bases definitivas de la Grand Mêlée 2027: formato, composición de bandas, horarios, puntuación y premios. Puedes consultarlas en la sección **Bases** y descargarlas en PDF.',
  },
  {
    fecha: '2026-12-01',
    titulo: '¡Se abre la convocatoria!',
    texto: 'Presentamos la Grand Melee SAGA España 2027. Las inscripciones abrirán pronto; el plazo será hasta el viernes 22 de enero de 2027 o hasta completar los 14 equipos.',
  },
]

export const faq = [
  { p: '¿Puedo apuntarme sin equipo completo?', r: 'Sí: escribe a la organización y tratará de ponerte en contacto con otros jugadores.' },
  { p: '¿Qué incluye la inscripción?', r: '100 € por equipo de tres, incluida la comida del sábado (bocatas y bebidas). La recaudación se destina a premios y a los gastos del torneo.' },
  { p: '¿Contra quién juego?', r: 'Solo contra rivales de tu misma época (Antigüedad, Edad Oscura o Edad Media). Cada equipo debe tener un jugador de cada época y sus puntos de victoria suman para el equipo.' },
  { p: '¿Cuántas partidas juego y a cuántos puntos?', r: 'Cinco partidas, todas a 6 puntos y de 2 h 30 min como máximo: tres el sábado y dos el domingo.' },
  { p: '¿Es obligatorio el punto de mercenarios?', r: 'Sí en la lista: 6 puntos de banda + 1 de mercenarios de tu época. Pero usarlo en cada partida es opcional; si lo usas, sustituye a 1 punto de la banda.' },
  { p: '¿Tienen que estar pintadas las miniaturas?', r: 'Sí: al menos tres colores y peanas terminadas, representando en lo posible la facción y el equipo que llevan.' },
  { p: '¿Cuándo tengo que confirmar mi banda?', r: 'Entre el 17 y el 23 de mayo la organización pedirá a los capitanes que confirmen la época, la banda y la subfacción de cada jugador.' },
]
