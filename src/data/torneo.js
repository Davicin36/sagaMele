// ============================================================================
//  CONTENIDO DE LA WEB — edita aquí y la web se actualiza sola.
//  - Textos, listas, horarios, premios, organizadores… todo sale de este archivo.
//  - Las imágenes viven en /public/img y el vídeo en /public/video.
//  - En los textos puedes usar **negrita**.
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
    formularioUrl: 'https://docs.google.com/forms/d/1N-pMRA-m_kC6eNZlz6lJacuB99VphpOVkhY_5t_C3-A/viewform',
    abierta: false,
    url: 'https://www.gestionatustorneos.es/',
    titulo: 'Las inscripciones aún no están abiertas',
    parrafos: [
      'Todavía no es posible registrarse desde la web. Estamos preparando el torneo en **Gestión de Torneos** y abriremos las inscripciones en cuanto esté listo.',
      'Lo anunciaremos aquí, en la sección de Novedades. Mientras tanto, ve reuniendo a tus dos compañeros de armas.',
    ],
    recordatorio: [
      'Máximo **14 equipos** de 3 jugadores.',
      'Inscripción: **100 € por equipo** (incluye la comida del sábado).',
      'Plazas por **estricto orden de llegada**.',
      'Plazo hasta el **14 de febrero de 2027** o hasta completar el aforo.',
    ],
  },
  gestionTorneosUrl: 'https://www.gestionatustorneos.es/',
  datosClave: [
    { etiqueta: 'Fechas', valor: '29 – 30 mayo 2027' },
    { etiqueta: 'Formato', valor: 'Equipos de 3' },
    { etiqueta: 'Partidas', valor: '6 por jugador' },
    { etiqueta: 'Plazas', valor: '14 equipos' },
    { etiqueta: 'Inscripción', valor: '100 € / equipo' },
    { etiqueta: 'Lugar', valor: 'Goblintrader Central, Fuenlabrada' },
  ],
}

export const intro = {
  cita: 'Si alguna vez cuentan mi historia, que digan que caminé con gigantes. Los hombres se levantan y caen como el trigo de invierno, pero estos nombres nunca morirán.',
  titulo: '¡Forja tu destino en el gran torneo anual por equipos de SAGA España!',
  parrafos: [
    'Las eras de la historia vuelven a rugir sobre el campo de batalla. **Tres guerreros, tres épocas, un solo equipo.**',
    'Reúne una escuadra de tres jugadores, elige quién empuñará la espada de cada época y enfréntate a otros clanes en una lucha por el honor, la fortuna y la gloria eterna. Solo los valientes se alzarán con la victoria.',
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
    texto: 'Defiende tus tierras en tiempos de Invasiones o desata la furia de los Vikingos.',
    libros: ['Edad de las Invasiones', 'Edad de los Vikingos'],
    img: 'img/vikingo.jpg',
  },
  {
    nombre: 'Edad Media',
    arma: 'Blande la espada',
    texto: 'Marcha bajo la cruz o la media luna en las Cruzadas, ¡o cabalga con la noble Caballería!',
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
  aviso: 'Se ruega a los asistentes ser puntuales para facilitar la agilidad del torneo.',
  dias: [
    {
      dia: 'Sábado 29 de mayo',
      horas: '9:00 – 20:00',
      eventos: [
        { franja: 'Mañana', texto: '1ª partida · Blitz 1 (4 puntos)', detalle: '0:45 – 1:30' },
        { texto: '2ª partida · 6 puntos 1', detalle: '1:45 – 2:30' },
        { texto: 'Preparación de pintura' },
        { texto: 'Comida (menú prepedido)' },
        { franja: 'Tarde', texto: 'Votación de pintura' },
        { texto: '3ª partida · Blitz 2 (4 puntos)', detalle: '0:45 – 1:30' },
        { texto: '4ª partida · 6 puntos 2', detalle: '1:45 – 2:30' },
        { texto: 'Warlord Invisible y premio al mejor warlord invisible' },
        { texto: 'Cena de confraternización (opcional)' },
      ],
    },
    {
      dia: 'Domingo 30 de mayo',
      horas: '9:00 – 14:00',
      eventos: [
        { texto: '5ª partida · Blitz 3 (4 puntos)', detalle: '0:45 – 1:30' },
        { texto: '6ª partida · 6 puntos 3', detalle: '1:45 – 2:30' },
        { texto: 'Entrega de premios' },
      ],
    },
  ],
  nota: {
    titulo: '¿Qué es una partida Blitz?',
    texto: 'Una partida con las reglas normales de SAGA que se juega a **4 puntos**, y el warlord genera **2 dados SAGA**. Son partidas más rápidas, en las que hay que conseguir igualmente los objetivos del escenario adaptados a esa cantidad de puntos.',
  },
}

// Mostrar las bases en la web. Con false se ve "Próximamente bases" y se ocultan
// también el horario, los premios (con el Warlord Invisible) y las preguntas frecuentes.
// Cámbialo a true y se cargarán las bases de abajo.
export const basesPublicadas = false

// Bases del torneo: cada bloque es una sección desplegable.
// Tipos de contenido: { p: 'texto' }, { lista: [...] }, { nota: 'texto' }, { enlaces: [{texto, url}] }
export const bases = [
  {
    id: 'formato',
    titulo: 'Formato del torneo',
    contenido: [
      { p: 'Equipos de **3 jugadores**. Cada integrante juega todas sus partidas con la misma banda y **solo contra jugadores de su misma época**: es como jugar tres torneos individuales cuyos puntos se suman para formar la puntuación del equipo.' },
      { lista: [
        '**Antigüedad:** Edad de Alejandro, Edad de Aníbal y Edad de los Césares.',
        '**Edad Oscura:** Edad de las Invasiones y Edad de los Vikingos.',
        '**Edad Media:** Edad de las Cruzadas y Edad de la Caballería.',
      ] },
      { p: 'Primera ronda con cruces aleatorios, evitando en lo posible enfrentar equipos del mismo club o ciudad (la organización puede hacer pequeños ajustes para lograrlo). Después, **sistema suizo por equipos**: la suma de puntos de los tres jugadores decide cruces, clasificación y premios principales. Los puntos individuales se usan para el resto de premios.' },
      { p: 'Plataforma de gestión del torneo:' },
      { enlaces: [{ texto: 'Gestión de Torneos', url: '#registro' }] },
    ],
  },
  {
    id: 'inscripcion',
    titulo: 'Plazas e inscripción',
    contenido: [
      { lista: [
        'Máximo **14 equipos** de 3 jugadores (42 jugadores).',
        'Equipos de 3 jugadores obligatoriamente. Si no tienes equipo completo, contacta con la organización y trataremos de ubicarte con otros jugadores sueltos.',
        'Confirmación de registro por **estricto orden de llegada**; tras ella se realiza el pago.',
        'Coste: **100 € por equipo** (incluye la comida del sábado). Pago por Bizum; los datos se envían con la confirmación.',
        'Plazo de inscripción y pago: hasta el **14 de febrero de 2027**, o antes si se cubren los 14 equipos.',
        'Si se completa el aforo, los participantes adicionales pasan a lista de espera.',
      ] },
      { enlaces: [
        { texto: 'Inscripción', url: '#registro' },
        { texto: 'holaSAGAspain@gmail.com', url: 'mailto:holaSAGAspain@gmail.com' },
      ] },
    ],
  },
  {
    id: 'bandas',
    titulo: 'Composición de bandas',
    contenido: [
      { p: 'Son válidas todas las bandas de todas las edades, aplicando las FAQs más actualizadas disponibles en la fecha del torneo.' },
      { p: '**Se permite:**' },
      { lista: [
        'El uso de "Viejos amigos, nuevos enemigos".',
        'Estandartes en Edad de las Invasiones, Edad de los Vikingos y Edad de las Cruzadas.',
        'La banda de Skraelings en Edad de los Vikingos (disponible en la web de Studio Tomahawk).',
        'La tabla de mercenarios histórica de la Edad de los Vikingos.',
      ] },
      { p: '**No se permite:**' },
      { lista: ['Unidades legendarias o leyendas de la caballería.', 'Estratagemas.'] },
      { p: 'Las bandas se componen de **7 puntos enteros** (excluyendo unidades de medio punto como cañón o manubalista), con un máximo opcional de 1 punto de mercenarios de su época, indicando qué unidad mercenaria se usará durante todo el torneo. Las partidas normales se juegan a **6 puntos** y las Blitz a **4 puntos**, elegidos de esos 7; antes del despliegue se decide si se usan los mercenarios.' },
      { p: 'Cada participante indicará su subfacción (p. ej. Godos – Ostrogodos) y la distribución de sus 7 puntos. La semana antes del torneo la organización contactará con los capitanes para confirmar época, banda y subfacción.' },
      { nota: '**Ejemplo.** Banda: 2 pts de guardias, 4 de guerreros, 1 de levas y 1 de desertores romanos [mercenarios]. Partida normal: warlord, 2 guardias, 3 guerreros y 1 mercenarios (6 pts). Partida Blitz: warlord, 1 guardias, 2 guerreros y 1 levas (4 pts).' },
      { p: '**FAQ de reclutamiento:** el cañón no cuenta como unidad mercenaria al reclutar (pág. 79 del Libro de Caballería). Según "Personalizando tu banda" (pág. 47 del Reglamento SAGA 2022), la lista podrá variar 0,5 puntos durante el despliegue de cada partida.' },
    ],
  },
  {
    id: 'reglas',
    titulo: 'Reglas vigentes',
    contenido: [
      { p: 'Reglamento de SAGA con las FAQs oficiales de Studio Tomahawk más actualizadas hasta el **23 de mayo de 2027**. En caso de disparidad entre versiones, prevalece la versión en castellano.' },
      { enlaces: [
        { texto: 'FAQs en castellano (Jugando SAGA)', url: 'https://jugandosaga.blogspot.com/' },
        { texto: 'Studio Tomahawk (inglés)', url: 'https://www.studio-tomahawk.com/en/saga/' },
      ] },
    ],
  },
  {
    id: 'materiales',
    titulo: 'Materiales necesarios',
    contenido: [
      { lista: [
        'Todas las miniaturas **pintadas** (mínimo tres colores y baseado) y representando su equipación en lo posible.',
        'Battleboard correspondiente.',
        'Dados SAGA y dados de 6 caras.',
        'Marcadores de fatiga.',
        'Reglas SAGA o cinta métrica (en centímetros).',
        '(Opcional) Un señor de la guerra pintado adicional para el Warlord Invisible.',
      ] },
    ],
  },
  {
    id: 'puntuacion',
    titulo: 'Puntuación y escenarios',
    contenido: [
      { lista: [
        'Victoria: **3** puntos de victoria.',
        'Empate: **1** punto de victoria.',
        'Derrota: **0** puntos de victoria.',
        'Matar al warlord: **+1** punto de victoria.',
      ] },
      { p: 'Es empate si no se gana por 3 o más puntos de escenario. Los puntos de masacre se calculan siempre, sea cual sea el escenario, para los premios finales.' },
      { p: '**Desempates, por orden:** puntos de victoria, puntos de torneo, puntos de masacre y señores de la guerra eliminados.' },
      { p: '**Escenarios:** 3 escenarios tipo Blitz a 4 puntos y 3 escenarios del libro de batallas a 6 puntos. Escenografía según la misión, con un máximo de 6 elementos por mesa.' },
    ],
  },
  {
    id: 'arbitraje',
    titulo: 'Árbitros y resolución de dudas',
    contenido: [
      { p: 'El **Jefe de Árbitros** será Ángel "Gakis", miembro de la organización. Las discrepancias que los jugadores no resuelvan de común acuerdo se elevarán a él, y su decisión será final durante el torneo.' },
      { p: 'Todos somos humanos y nadie posee "La Verdad" absoluta: si no estás de acuerdo, se debate después del torneo, preferiblemente con una cerveza en la mano. Voluntarios podrán actuar como árbitros de apoyo en mesas cercanas durante una ronda.' },
      { p: 'Cualquier situación no contemplada será resuelta por la organización; la autoridad última recae en el Jefe de Organización del Torneo.' },
      { nota: '**Y no olvidéis lo más importante: hemos venido a divertirnos y a pasar un buen rato.**' },
    ],
  },
]

export const premios = {
  intro: 'Todo lo recaudado se repartirá en premios.',
  categorias: [
    { icono: '🥇', titulo: 'Campeones', texto: 'Equipo ganador (oro).' },
    { icono: '🥈', titulo: 'Subcampeones', texto: 'Segundo equipo (plata).' },
    { icono: '🥉', titulo: 'Terceros', texto: 'Tercer equipo (bronce).' },
    { icono: '🥄', titulo: 'Cuchara de palo', texto: 'Para el equipo en última posición.' },
    { icono: '🎨', titulo: 'Mejor pintado', texto: 'Oro, plata y bronce por votación de todos los jugadores (3, 2 y 1 puntos a tres ejércitos distintos), sin distinguir época.' },
    { icono: '💀', titulo: 'Mata Warlords', texto: '1º y 2º jugador de cada época con más warlords eliminados. Desempata la masacre.' },
    { icono: '🩸', titulo: 'Sanguinario', texto: 'Jugador de cada época con más puntos de masacre. Desempatan los warlords eliminados.' },
  ],
}

export const warlordInvisible = {
  titulo: 'Warlord Invisible',
  texto: [
    'Actividad voluntaria y paralela al torneo: un intercambio de miniaturas entre jugadores. Trae un **Señor de la Guerra** para SAGA completamente pintado y jugable (a pie o a caballo, de la época que prefieras).',
    'Al participar entregas en propiedad tu miniatura; la organización te emparejará con otro jugador y recibirás la suya. Nada de miniaturas no jugables o de fantasía (sí, nada de "Papa Pitufo sobre escudo galo").',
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
      rol: 'Organizador principal y reclutador de la banda',
      bio: 'Jugador veterano de SAGA y uno de los pilares de la comunidad española, conocido por sus consejos sobre composición de bandas. También jugará: «¡Para eso me lancé a organizarla: para poder jugarla y ganarla!»',
      img: 'img/vikingo.jpg',
    },
    {
      nombre: 'Miguel "Macklaw"',
      rol: 'Coorganizador y project manager',
      bio: 'Desde Eindhoven (Países Bajos) coordina la logística y mantiene la comunicación fluida de un equipo repartido en tres países. También participará como jugador.',
      img: 'img/romano.jpg',
    },
    {
      nombre: 'Alfredo "Euromonkey"',
      apodo: 'El duque del amor',
      rol: 'Coorganizador y coordinación editorial',
      bio: 'Otro "exiliado" por Europa: trabaja en las instituciones de la UE en Bruselas y se encarga de las partes más normativas del reglamento. Creador de iniciativas como Armies on Parade. También competirá.',
      img: 'img/caballero.jpg',
    },
    {
      nombre: 'David Álvarez',
      rol: 'Coorganizador y creador de "Gestión de Torneos"',
      bio: 'Creador de la herramienta imprescindible para organizar, gestionar y crear el ranking de jugadores de SAGA. Veterano de las bandas más difíciles de llevar a la victoria en cada época.',
      img: 'img/templario.jpg',
    },
    {
      nombre: 'Ángel "Gakis"',
      rol: 'Jefe de Árbitros',
      bio: 'Figura clave de la comunidad hispana de SAGA. Durante años organizó en el Club 7º Grado las ligas más grandes del mundo por número de jugadores y torneos narrativos (¡incluso con trirremes romanos!). Esta vez no juega: neutral, imparcial e hiperresponsable.',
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
export const noticiasVisibles = false

// Novedades: añade una entrada ARRIBA cada vez que haya algo nuevo.
export const noticias = [
  {
    fecha: '2026-12-01',
    titulo: '¡Se abre la convocatoria!',
    texto: 'Presentamos la Grand Melee SAGA España 2027. Las inscripciones abrirán pronto; el plazo será hasta el 14 de febrero de 2027 o hasta completar los 14 equipos.',
  },
]

export const faq = [
  { p: '¿Puedo apuntarme sin equipo completo?', r: 'Sí: escríbenos y trataremos de ubicarte con otros jugadores sueltos o equipos incompletos.' },
  { p: '¿Qué incluye la inscripción?', r: '100 € por equipo, incluida la comida del sábado. Todo lo recaudado se reparte en premios.' },
  { p: '¿Contra quién juego?', r: 'Solo contra jugadores de tu misma época (Antigüedad, Edad Oscura o Edad Media), pero tus puntos suman para tu equipo.' },
  { p: '¿Tienen que estar pintadas las miniaturas?', r: 'Sí: mínimo tres colores y baseado, representando su equipación en lo posible.' },
  { p: '¿Cuándo tengo que confirmar mi banda?', r: 'La semana antes del torneo la organización contactará con los capitanes para confirmar época, banda y subfacción.' },
]
