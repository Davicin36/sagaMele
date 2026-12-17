// ============================================================================
//  BASES DEL TORNEO — única fuente de las bases, en castellano (es) e inglés (en).
//  - De aquí salen: la página de bases (#bases-es y #bases-en), los PDF que se generan
//    con "pnpm pdf" y los desplegables de la sección Bases de la portada (solo "es").
//  - Si cambias algo en un idioma, cámbialo también en el otro.
//  - En los textos puedes usar **negrita**.
//  - Tipos de bloque:
//      { p: 'texto' }                      párrafo
//      { h: 'texto' }                      subtítulo
//      { lista: ['a', 'b'] }               lista con viñetas
//      { nota: 'texto' }                   recuadro destacado
//      { enlaces: [{ texto, url }] }       botones con enlaces
//      { tabla: { columnas: [...], filas: [[...], ...], pie: 'texto opcional' } }
//      { persona: { nombre, rol, bio, img } }
//      { medallas: [{ nombre, puntos }] }           medallas de oro, plata y bronce
//      { caja: { img, titulo, contenido: [...] } }  recuadro oscuro con imagen
//      { cierre: { titulo, texto } }               despedida grande y centrada
//    En una tabla, etiquetas: true pinta la primera columna como insignias de color (épocas).
//  - mismaPagina: true → en el PDF la sección sigue en la misma página que la anterior
//    (si no, cada sección empieza en página nueva).
//  - soloDocumento: true  → la sección sale en la página/PDF de bases, pero no en los
//    desplegables de la portada (porque la portada ya tiene su propia sección).
// ============================================================================

const mapa = 'https://maps.app.goo.gl/G6hApcELB2DCjecZA'
const email = 'holaSAGAspain@gmail.com'
const formulario = 'https://forms.gle/mXBthENtckEwxxRm6'
const gestion = 'https://www.gestionatustorneos.es/'
const web = 'https://sagamelee.netlify.app/'
const faqEs = 'https://jugandosaga.blogspot.com/'
const faqEn = 'https://www.studio-tomahawk.com/en/saga/'
const booklet = 'https://www.studio-tomahawk.com/dl/EN_Tournament_Booklet.pdf'

export const basesDoc = {
  // ------------------------------------------------------------------ CASTELLANO
  es: {
    idioma: 'es',
    tituloPagina: 'Bases · SAGA Grand Mêlée España 2027',
    ui: {
      volver: 'Volver a la web',
      descargar: 'Descargar PDF',
      otroIdioma: 'English',
      indice: 'Índice',
      pie: 'SAGA GRAND MÊLÉE ESPAÑA 2027 · Bases',
    },
    portada: {
      sobretitulo: 'Torneo nacional por equipos',
      titulo: 'SAGA Grand Mêlée España',
      edicion: '2027',
      fecha: '29 y 30 de mayo de 2027',
      lugar: 'Goblintrader Central, Fuenlabrada (Madrid)',
      contacto: `Para más información: ${email}`,
    },
    cita: [
      'Si alguna vez cuentan mi historia, que digan que caminé con gigantes.',
      'Los hombres se levantan y caen como el trigo de invierno, pero estos nombres nunca morirán…',
      'Que digan que viví en la época de los Juanes… Juan Fernández Pantoja el inmortal persa… Juan González el romano heredero de Excalibur.',
      'Que digan que viví en la época de Juan Pedro Orta Ávila el pater condotiero… ¡el mata warlords!',
    ],
    intro: {
      titulo: 'Tres guerreros, tres épocas, un solo equipo',
      parrafos: [
        '¡Forja tu destino en el gran torneo anual por equipos de SAGA España! Las eras de la historia vuelven a rugir sobre el campo de batalla.',
        '**Antigüedad.** Blande la falcata y revive la gloria de Alejandro, el genio militar de Aníbal y la brillante ambición de César.',
        '**Edad Oscura.** Blande el seax y el hacha, defiende tus tierras en tiempos de invasiones o desata la furia de Odín.',
        '**Edad Media.** Blande la espada, marcha bajo la cruz o la media luna en las Cruzadas, o cabalga con la noble caballería.',
        'Reúne una escuadra de tres jugadores y enfréntate a otros clanes por el honor, la fortuna y la gloria eterna. ¿Estás listo para escribir tu nombre en la historia?',
      ],
    },
    secciones: [
      {
        id: 'general',
        titulo: 'Información general',
        contenido: [
          { h: 'Fecha y lugar del evento' },
          { p: 'La SAGA Grand Mêlée España 2027 se celebrará el **sábado 29 y el domingo 30 de mayo de 2027** en las instalaciones de **Goblintrader Central**, en Fuenlabrada (Madrid): Calle Almanzor, 10, 28944 Fuenlabrada (Madrid).' },
          { enlaces: [{ texto: 'Ver en Google Maps', url: mapa }, { texto: email, url: `mailto:${email}` }] },
          { h: 'Plazas' },
          { p: 'El torneo contará con un máximo de **14 equipos de 3 jugadores** cada uno.' },
          { p: 'El plazo de inscripción permanecerá abierto hasta el **viernes 22 de enero de 2027** o hasta que se complete el aforo. Una vez cubiertas todas las plazas, los equipos interesados pasarán a formar parte de una lista de espera, por orden de solicitud.' },
          { p: 'La gestión del torneo, incluidos el registro de equipos y bandas, los emparejamientos y las clasificaciones, se realizará a través de la plataforma **Gestión de Torneos**.' },
        ],
      },
      {
        id: 'formato',
        titulo: 'Formato del torneo',
        contenido: [
          { h: 'Composición de los equipos y épocas' },
          { p: 'El torneo se disputará por equipos de tres jugadores, cada uno de los cuales representará una época diferente. **Cada equipo deberá contar obligatoriamente con un representante de cada una de las tres épocas.**' },
          { p: 'Cada jugador disputará todas sus partidas con la misma banda durante todo el torneo y se enfrentará **exclusivamente a rivales de su misma época**. Las épocas y sus libros de referencia serán los siguientes:' },
          { tabla: {
            columnas: ['Época', 'Libros de referencia'],
            etiquetas: true,
            filas: [
              ['Antigüedad', 'Edad de Alejandro, Edad de Aníbal y Edad de los Césares'],
              ['Edad Oscura', 'Edad de las Invasiones y Edad de los Vikingos'],
              ['Edad Media', 'Edad de las Cruzadas y Edad de la Caballería'],
            ],
          } },
          { p: 'En cada ronda, los equipos se enfrentarán entre sí mediante tres partidas individuales simultáneas, una por cada época. Los resultados obtenidos por los tres integrantes contribuirán a la clasificación general de su equipo, conforme al apartado «Puntuación y desempates».' },
          { h: 'Modalidades de juego' },
          { p: 'El torneo constará de **seis rondas**: cuatro el sábado y dos el domingo. Ambas modalidades se alternarán y cada jornada comenzará con una partida de SAGA Blitz.' },
          { p: 'Cada jugador disputará **tres partidas normales a 6 puntos** de 2 horas y 30 minutos y **tres partidas de SAGA Blitz a 4 puntos** de 1 hora y 30 minutos. En ambas modalidades, los jugadores elegirán las unidades de su lista de 7 puntos conforme al apartado «Composición de las bandas».' },
          { nota: '**¿Qué es SAGA Blitz?** Se aplican las reglas habituales de SAGA con bandas de 4 puntos. El warlord genera 2 dados SAGA y los objetivos de los escenarios se adaptan a esta modalidad.' },
          { h: 'Escenarios y escenografía' },
          { p: 'Se jugarán tres escenarios específicos de SAGA Blitz y tres del Libro de Batallas de SAGA. Se anunciarán más adelante. Cada escenario determinará la escenografía, con un máximo de **seis elementos por mesa**.' },
        ],
      },
      {
        id: 'inscripcion',
        titulo: 'Inscripción y pago',
        contenido: [
          { p: `**Web del torneo:** ${web.replace('https://', '').replace(/\/$/, '')}. Allí también estará disponible toda la información del torneo.` },
          { h: 'Solicitud de inscripción' },
          { p: 'Los equipos interesados deberán completar el formulario de registro. Quienes no dispongan de un equipo completo podrán contactar con la organización para que intente ponerlos en contacto con otros jugadores.' },
          { p: 'La organización confirmará las solicitudes **por orden de llegada** y enviará al capitán de cada equipo las instrucciones de pago por correo electrónico.' },
          { h: 'Cuota y plazo de pago' },
          { p: 'La inscripción tendrá un coste de **100 € por equipo** e incluirá la comida del sábado. El plazo de pago finalizará el **viernes 22 de enero de 2027** o antes si se cubren las 14 plazas.' },
          { h: 'Registro de bandas' },
          { p: 'La semana anterior al torneo, la organización pedirá a los capitanes que confirmen la época, la banda y la subfacción de cada jugador.' },
          { enlaces: [{ texto: 'Formulario de inscripción', url: formulario }, { texto: 'Gestión de Torneos', url: gestion }] },
        ],
      },
      {
        id: 'reglas',
        titulo: 'Reglamento y FAQ',
        contenido: [
          { p: 'Se aplicarán el Reglamento SAGA, el Libro de Batallas, los libros de cada época, el libro de torneo y las **FAQ oficiales de Studio Tomahawk**. En caso de discrepancia entre versiones lingüísticas del reglamento o de las FAQ, **prevalecerá la versión en castellano**.' },
          { enlaces: [
            { texto: 'FAQ en castellano', url: faqEs },
            { texto: 'FAQ en inglés', url: faqEn },
            { texto: 'Libro de torneo', url: booklet },
          ] },
          { h: 'Si una banda deja de generar dados SAGA' },
          { p: 'Se aplicará la regla «No more Saga Dice?» del Tournament Booklet V2 (enero de 2025, P2, página 3 del PDF), que prevalecerá sobre la del reglamento general. Además, se registrarán los puntos de masacre acumulados hasta ese momento.' },
        ],
      },
      {
        id: 'bandas',
        titulo: 'Composición de las bandas',
        contenido: [
          { h: 'Lista de 7 puntos' },
          { p: 'Cada jugador debe inscribir **6 puntos de banda y 1 punto adicional obligatorio de mercenarios** de su época.' },
          { p: 'La lista debe indicar la facción, la subfacción (por ejemplo, godos – ostrogodos), la distribución de los puntos y la unidad mercenaria elegida, que será la misma durante todo el torneo. Se utilizarán puntos enteros, salvo para unidades de medio punto como el cañón o la manubalista.' },
          { h: 'Selección antes de cada partida' },
          { p: 'El uso de la unidad mercenaria en cada partida es opcional. Cada jugador lo decidirá antes del despliegue. Si la incluye, su punto cuenta dentro del límite de la partida y sustituye a 1 punto de la banda.' },
          { tabla: {
            columnas: ['Modalidad', 'Sin mercenarios', 'Con mercenarios'],
            filas: [
              ['Normal · 6 puntos', '6 puntos de banda', '5 de banda + 1 de mercenarios'],
              ['Blitz · 4 puntos', '4 puntos de banda', '3 de banda + 1 de mercenarios'],
            ],
          } },
          { h: 'Ajustes y excepciones' },
          { p: 'El cañón no cuenta como unidad mercenaria a efectos del límite de reclutamiento (Libro de Caballería, pág. 79).' },
          { p: 'Al desplegar en cada partida, la composición de la lista podrá variar en 0,5 puntos según «Personalizando tu banda» (Reglamento SAGA, edición de 2022, pág. 47).' },
          { h: 'Ejemplo de selección de unidades' },
          { tabla: {
            columnas: ['Lista o partida', 'Guardias', 'Guerreros', 'Levas', 'Desertores romanos', 'Total'],
            filas: [
              ['Lista completa', '2', '3', '1', '1', '7'],
              ['Partida Normal', '2', '3', '0', '1', '6'],
              ['Partida Blitz', '1', '2', '1', '0', '4'],
            ],
            pie: 'Los valores se expresan en puntos. En ambas partidas se incluye al warlord. Los desertores romanos son la unidad mercenaria de este ejemplo.',
          } },
          { h: 'Opciones permitidas y restricciones' },
          { lista: [
            'Se admiten todas las bandas de las épocas indicadas y el uso de «Viejos amigos, nuevos enemigos».',
            'Se permiten estandartes en la Edad de las Invasiones, la Edad de los Vikingos y la Edad de las Cruzadas.',
            'En la Edad de los Vikingos se admiten los Skraelings, disponibles en la web de Studio Tomahawk, y se usará la tabla histórica de mercenarios de esa época.',
            'Quedan **excluidas** las unidades legendarias, las leyendas de la Caballería y las estratagemas.',
          ] },
        ],
      },
      {
        id: 'materiales',
        titulo: 'Material necesario',
        contenido: [
          { lista: [
            'Miniaturas **pintadas con al menos tres colores** y peanas terminadas. En la medida de lo posible, deben representar la facción y el equipo que llevan.',
            'Tablero de batalla de la facción, dados SAGA, dados de seis caras, marcadores de fatiga y reglas de medición SAGA en centímetros.',
          ] },
        ],
      },
      {
        id: 'emparejamientos',
        mismaPagina: true,
        titulo: 'Sistema de emparejamientos',
        contenido: [
          { p: 'El primer cruce será **aleatorio**. La organización podrá ajustarlo para evitar, en lo posible, enfrentamientos entre equipos del mismo club o ciudad. A partir de la segunda ronda se aplicará el **sistema suizo por equipos**.' },
          { p: 'Para los cruces se utilizará la clasificación general del equipo, calculada a partir de los resultados de sus tres jugadores. Las clasificaciones individuales de cada época no afectan a los emparejamientos.' },
        ],
      },
      {
        id: 'puntuacion',
        titulo: 'Puntuación y desempates',
        contenido: [
          { h: 'Resultado de cada partida' },
          { p: 'Para ganar se necesita una **ventaja mínima de 3 puntos de escenario**. Si la diferencia es menor, la partida termina en empate. Según la misión, se contarán puntos de masacre, supervivencia, conquista u otros objetivos específicos.' },
          { tabla: {
            columnas: ['Resultado o acción', 'Puntos de victoria'],
            filas: [['Victoria', '3'], ['Empate', '1'], ['Derrota', '0'], ['Eliminar al warlord rival', '+1']],
          } },
          { p: 'En todas las partidas se anotarán también los puntos de torneo según el libro de torneo, los puntos de masacre y los warlords eliminados, con independencia del escenario.' },
          { h: 'Clasificación general por equipos' },
          { p: 'Se suman los resultados de los tres integrantes del equipo. El equipo con la mayor puntuación acumulada se proclamará campeón. En caso de empate, se pasa al criterio siguiente. En todos los casos, la cifra más alta obtiene la mejor posición.' },
          { tabla: {
            columnas: ['Orden', 'Criterio'],
            filas: [['1.º', 'Puntos de victoria'], ['2.º', 'Puntos de torneo'], ['3.º', 'Puntos de masacre'], ['4.º', 'Número de warlords eliminados']],
          } },
        ],
      },
      {
        id: 'horarios',
        titulo: 'Horarios del torneo',
        soloDocumento: true,
        contenido: [
          { h: 'Sábado 29 de mayo' },
          { tabla: {
            columnas: ['Horario', 'Actividad', 'Duración'],
            filas: [
              ['09:00–09:30', 'Registro y bienvenida', '30 min'],
              ['09:45–11:15', 'Ronda 1 · Blitz', '1 h 30 min'],
              ['11:30–14:00', 'Ronda 2 · 6 puntos', '2 h 30 min'],
              ['14:00–15:00', 'Comida · Bocadillos por encargo', '1 h'],
              ['15:00–16:30', 'Ronda 3 · Blitz', '1 h 30 min'],
              ['16:30–19:00', 'Ronda 4 · 6 puntos', '2 h 30 min'],
            ],
            pie: 'Al finalizar la cuarta ronda se celebrará el Warlord Invisible y se entregará su premio. Después habrá una cena de confraternización opcional.',
          } },
          { h: 'Domingo 30 de mayo' },
          { tabla: {
            columnas: ['Horario', 'Actividad', 'Duración'],
            filas: [
              ['09:00', 'Llegada de los jugadores', '—'],
              ['09:15–10:45', 'Ronda 5 · Blitz', '1 h 30 min'],
              ['10:45–11:00', 'Preparación de las bandas', '15 min'],
              ['11:00–11:30', 'Armies on Parade · Exposición y votación', '30 min'],
              ['11:30–14:00', 'Ronda 6 · 6 puntos', '2 h 30 min'],
              ['14:15–15:00', 'Entrega de premios', '45 min'],
            ],
          } },
          { nota: 'Os pedimos **puntualidad** para que todas las rondas comiencen a la hora prevista.' },
        ],
      },
      {
        id: 'premios',
        titulo: 'Premios y categorías',
        soloDocumento: true,
        contenido: [
          { p: 'La organización destinará **toda la recaudación a premios**.' },
          { h: 'Clasificación general por equipos' },
          { p: 'Los tres primeros equipos recibirán oro, plata y bronce, respectivamente. El último clasificado recibirá la **Cuchara de Palo**.' },
          { h: 'Premios individuales por época' },
          { p: 'Se concederán los dos premios siguientes en cada una de las tres épocas.' },
          { tabla: {
            columnas: ['Premio', 'Criterio principal', 'En caso de empate'],
            filas: [
              ['Mata Warlords', 'Más warlords eliminados. No cuentan otros héroes.', 'Más puntos de masacre.'],
              ['Sanguinario', 'Más puntos de masacre.', 'Más warlords eliminados.'],
            ],
          } },
          { h: 'Pintura · Armies on Parade' },
          { p: 'El domingo, de 11:00 a 11:30, entre las rondas 5 y 6, quienes quieran participar expondrán su banda completa sobre la mesa. Las bandas de todas las épocas competirán juntas por los tres premios de pintura.' },
          { p: 'Podéis utilizar la escenografía de la mesa, compartiéndola con el rival si ambos la necesitáis. También podéis traer un diorama, una bandeja de exposición o decoración propia. Si tenéis dudas, consultad antes con la organización.' },
          { p: 'Cada jugador podrá visitar la exposición y votar a tres bandas distintas, de cualquier época. Deberá asignar una medalla a cada una.' },
          { medallas: [{ nombre: 'Oro', puntos: '3 puntos' }, { nombre: 'Plata', puntos: '2 puntos' }, { nombre: 'Bronce', puntos: '1 punto' }] },
          { p: 'Ganarán las tres bandas con más puntos. La organización resolverá los empates. Se abstendrán quienes opten al premio o tengan a un compañero de equipo entre los aspirantes empatados.' },
        ],
      },
      {
        id: 'actividades',
        titulo: 'Warlord Invisible y cena',
        soloDocumento: true,
        contenido: [
          { caja: { img: 'img/barbaro.jpg', titulo: 'El Warlord Invisible · Participación voluntaria', contenido: [
            { p: 'Trae un señor de la guerra de SAGA de cualquier época, a pie o a caballo, pintado por completo y apto para jugar. No se admiten miniaturas de fantasía ni piezas que no puedan usarse en partida.' },
            { p: 'La organización te emparejará con otro participante. **El intercambio es definitivo.** Cada uno se quedará con la miniatura del otro.' },
            { enlaces: [{ texto: `Apúntate: ${email}`, url: `mailto:${email}?subject=Warlord%20Invisible` }] },
          ] } },
          { h: 'Cena de confraternización' },
          { p: 'El sábado, después del Warlord Invisible, los participantes que lo deseen podrán quedarse a cenar juntos.' },
        ],
      },
      {
        id: 'arbitraje',
        titulo: 'Arbitraje y responsabilidad de la organización',
        contenido: [
          { h: 'Arbitraje y resolución de dudas' },
          { p: 'Intentad llegar a un acuerdo en la mesa. Si la duda persiste, acudid a **Ángel «Gakis»**, jefe de árbitros, o a **Alfredo Carda «Euromonkey»**, miembro de la organización. Los voluntarios podrán prestar apoyo arbitral en mesas cercanas durante una única ronda.' },
          { p: 'El jefe de árbitros resolverá las discrepancias de interpretación de las reglas. Su decisión será **imparcial, definitiva y no recurrible** durante el torneo.' },
          { h: 'Responsabilidad de la organización' },
          { p: 'La organización velará por el cumplimiento del horario y el buen desarrollo del evento. Resolverá los casos excepcionales y las situaciones que no contemplen el reglamento ni estas bases. En caso de desacuerdo sobre esas situaciones, decidirá el jefe de organización.' },
          { p: 'Las decisiones serán de obligado cumplimiento durante el torneo. Después del evento, la organización estará abierta al diálogo y a las críticas constructivas.' },
          { p: 'La organización podrá modificar estas bases para mejorar la jugabilidad o el desarrollo del torneo. Comunicará cualquier cambio a los equipos inscritos.' },
          { cierre: { titulo: '¡Hemos venido a pasarlo bien!', texto: 'Os pedimos deportividad, compañerismo y buen humor en todas las mesas.' } },
        ],
      },
      {
        id: 'equipo',
        titulo: 'Equipo organizador',
        soloDocumento: true,
        contenido: [
          { persona: { nombre: 'Aitor «Syberia»', rol: 'Organización principal', img: 'img/vikingo.jpg', bio: 'Jugador veterano y uno de los pilares de la comunidad española de SAGA, siempre dispuesto a debatir facciones y aconsejar sobre bandas. Ha reunido al equipo organizador y también competirá. Como él mismo dice, «¡Para eso me lancé a organizarla, para poder jugarla y ganarla!»' } },
          { persona: { nombre: 'Miguel «Macklaw»', rol: 'Coordinación del proyecto', img: 'img/romano.jpg', bio: 'Desde Eindhoven, en los Países Bajos, coordina la logística y mantiene en contacto a un equipo repartido entre tres países. También participará como jugador en el torneo.' } },
          { persona: { nombre: 'Alfredo Carda «Euromonkey»', rol: 'Coordinación editorial', img: 'img/caballero.jpg', bio: 'Trabaja en las instituciones de la Unión Europea en Bruselas. Se ocupa de la redacción de las bases y de las cuestiones normativas. También ha impulsado iniciativas como Armies on Parade.' } },
          { persona: { nombre: 'David «Rocas»', rol: 'Desarrollo web', img: 'img/templario.jpg', bio: 'Diseñó Gestión de Torneos, la plataforma que usamos para registrar las bandas, organizar los cruces y publicar la clasificación. Como jugador veterano, conoce bien el reto de llevar a la victoria a las bandas más difíciles de cada época.' } },
          { persona: { nombre: 'Ángel «Gakis»', rol: 'Jefe de árbitros', img: 'img/hoplita.jpg', bio: 'Ha organizado ligas de SAGA en el Club 7.º Grado de Madrid y torneos narrativos en Freak Wars y 7G, ¡incluso con trirremes romanos! En esta edición deja los dados a un lado para dedicarse al arbitraje.' } },
        ],
      },
    ],
  },

  // --------------------------------------------------------------------- ENGLISH
  en: {
    idioma: 'en',
    tituloPagina: 'Rules pack · SAGA Grand Mêlée España 2027',
    ui: {
      volver: 'Back to the website',
      descargar: 'Download PDF',
      otroIdioma: 'Castellano',
      indice: 'Contents',
      pie: 'SAGA GRAND MÊLÉE ESPAÑA 2027 · Rules pack',
    },
    portada: {
      sobretitulo: 'National team tournament',
      titulo: 'SAGA Grand Mêlée España',
      edicion: '2027',
      fecha: '29 & 30 May 2027',
      lugar: 'Goblintrader Central, Fuenlabrada (Madrid, Spain)',
      contacto: `More information: ${email}`,
    },
    cita: [
      'If they ever tell my story, let them say I walked with giants.',
      'Men rise and fall like the winter wheat, but these names will never die…',
      'Let them say I lived in the time of the Juans… Juan Fernández Pantoja, the immortal Persian… Juan González, the Roman heir to Excalibur.',
      'Let them say I lived in the time of Juan Pedro Orta Ávila, the condottiero patriarch… the Warlord slayer!',
    ],
    intro: {
      titulo: 'Three warriors, three ages, one team',
      parrafos: [
        'Forge your destiny in SAGA España’s great annual team tournament! The ages of history roar once more across the battlefield.',
        '**Antiquity.** Wield the falcata and relive the glory of Alexander, the military genius of Hannibal and the brilliant ambition of Caesar.',
        '**Dark Ages.** Wield seax and axe, defend your lands in times of invasion or unleash the fury of Odin.',
        '**Middle Ages.** Wield the sword, march under the cross or the crescent in the Crusades, or ride with noble chivalry.',
        'Gather a band of three players and face other clans for honour, fortune and eternal glory. Are you ready to write your name in history?',
      ],
    },
    secciones: [
      {
        id: 'general',
        titulo: 'General information',
        contenido: [
          { h: 'Date and venue' },
          { p: 'SAGA Grand Mêlée España 2027 will be held on **Saturday 29 and Sunday 30 May 2027** at **Goblintrader Central**, Fuenlabrada (Madrid): Calle Almanzor, 10, 28944 Fuenlabrada (Madrid), Spain.' },
          { enlaces: [{ texto: 'View on Google Maps', url: mapa }, { texto: email, url: `mailto:${email}` }] },
          { h: 'Places' },
          { p: 'The tournament is limited to **14 teams of 3 players** each.' },
          { p: 'Registration will remain open until **Friday 22 January 2027** or until all places are filled. Once all places are taken, further teams will join a waiting list in order of application.' },
          { p: 'The tournament, including team and warband registration, pairings and standings, will be run through the **Gestión de Torneos** platform.' },
        ],
      },
      {
        id: 'formato',
        titulo: 'Tournament format',
        contenido: [
          { h: 'Teams and ages' },
          { p: 'The tournament is played by teams of three players, each representing a different age. **Every team must include one player from each of the three ages.**' },
          { p: 'Each player uses the same warband for every game of the tournament and plays **only against opponents from the same age**. The ages and their reference books are:' },
          { tabla: {
            columnas: ['Age', 'Reference books'],
            etiquetas: true,
            filas: [
              ['Antiquity', 'Age of Alexander, Age of Hannibal and Age of Caesars'],
              ['Dark Ages', 'Age of Invasions and Age of Vikings'],
              ['Middle Ages', 'Age of Crusades and Age of Chivalry'],
            ],
          } },
          { p: 'In each round, teams face each other in three simultaneous individual games, one per age. The results of all three members count towards their team’s overall standing, as set out in “Scoring and tie-breakers”.' },
          { h: 'Game modes' },
          { p: 'The tournament consists of **six rounds**: four on Saturday and two on Sunday. The two modes alternate, and each day starts with a SAGA Blitz game.' },
          { p: 'Each player will play **three standard 6-point games** of 2 hours 30 minutes and **three 4-point SAGA Blitz games** of 1 hour 30 minutes. In both modes, players choose their units from their 7-point list, as set out in “Warband composition”.' },
          { nota: '**What is SAGA Blitz?** The usual SAGA rules apply, with 4-point warbands. The Warlord generates 2 SAGA dice, and scenario objectives are adapted to this mode.' },
          { h: 'Scenarios and terrain' },
          { p: 'Three SAGA Blitz scenarios and three scenarios from the SAGA Book of Battles will be played. They will be announced later. Each scenario determines the terrain, with a maximum of **six pieces per table**.' },
        ],
      },
      {
        id: 'inscripcion',
        titulo: 'Registration and payment',
        contenido: [
          { p: `**Tournament website:** ${web.replace('https://', '').replace(/\/$/, '')}. All tournament information will also be available there.` },
          { h: 'Applying to register' },
          { p: 'Interested teams must fill in the registration form. Players without a full team can contact the organisers, who will try to put them in touch with other players.' },
          { p: 'The organisers will confirm applications **in order of arrival** and will email each team captain the payment instructions.' },
          { h: 'Fee and payment deadline' },
          { p: 'Registration costs **€100 per team** and includes Saturday lunch. The payment deadline is **Friday 22 January 2027**, or earlier if all 14 places are filled.' },
          { h: 'Warband registration' },
          { p: 'In the week before the tournament, the organisers will ask captains to confirm each player’s age, warband and sub-faction.' },
          { enlaces: [{ texto: 'Registration form', url: formulario }, { texto: 'Gestión de Torneos', url: gestion }] },
        ],
      },
      {
        id: 'reglas',
        titulo: 'Rules and FAQ',
        contenido: [
          { p: 'The SAGA Rulebook, the Book of Battles, the books for each age, the Tournament Booklet and the **official Studio Tomahawk FAQ** will apply. Where language versions of the rules or FAQ differ, **the Spanish version prevails**.' },
          { enlaces: [
            { texto: 'FAQ in Spanish', url: faqEs },
            { texto: 'FAQ in English', url: faqEn },
            { texto: 'Tournament Booklet', url: booklet },
          ] },
          { h: 'If a warband stops generating SAGA dice' },
          { p: 'The “No more Saga Dice?” rule from Tournament Booklet V2 (January 2025, P2, page 3 of the PDF) applies and takes precedence over the general rulebook. Massacre points scored up to that moment are also recorded.' },
        ],
      },
      {
        id: 'bandas',
        titulo: 'Warband composition',
        contenido: [
          { h: '7-point list' },
          { p: 'Each player must register **6 points of warband plus 1 compulsory additional point of mercenaries** from their age.' },
          { p: 'The list must state the faction, the sub-faction (for example, Goths – Ostrogoths), how the points are allocated and the chosen mercenary unit, which stays the same for the whole tournament. Whole points are used, except for half-point units such as the cannon or the manuballista.' },
          { h: 'Choosing units before each game' },
          { p: 'Using the mercenary unit is optional in each game. Each player decides before deployment. If included, its point counts towards the game’s limit and replaces 1 point of the warband.' },
          { tabla: {
            columnas: ['Mode', 'Without mercenaries', 'With mercenaries'],
            filas: [
              ['Standard · 6 points', '6 points of warband', '5 of warband + 1 of mercenaries'],
              ['Blitz · 4 points', '4 points of warband', '3 of warband + 1 of mercenaries'],
            ],
          } },
          { h: 'Adjustments and exceptions' },
          { p: 'The cannon does not count as a mercenary unit for recruitment limits (Age of Chivalry, p. 79).' },
          { p: 'When deploying for each game, the list may vary by 0.5 points as per “Customising your warband” (SAGA Rulebook, 2022 edition, p. 47).' },
          { h: 'Example of unit selection' },
          { tabla: {
            columnas: ['List or game', 'Hearthguards', 'Warriors', 'Levies', 'Roman deserters', 'Total'],
            filas: [
              ['Full list', '2', '3', '1', '1', '7'],
              ['Standard game', '2', '3', '0', '1', '6'],
              ['Blitz game', '1', '2', '1', '0', '4'],
            ],
            pie: 'Values are in points. The Warlord is included in both games. The Roman deserters are the mercenary unit in this example.',
          } },
          { h: 'Allowed options and restrictions' },
          { lista: [
            'All warbands of the listed ages are allowed, as is the use of “Old Friends, New Enemies”.',
            'Banners are allowed in Age of Invasions, Age of Vikings and Age of Crusades.',
            'In Age of Vikings, the Skraelings (available on the Studio Tomahawk website) are allowed, and the historical mercenary table for that age is used.',
            'Legendary units, Legends of Chivalry and stratagems are **not allowed**.',
          ] },
        ],
      },
      {
        id: 'materiales',
        titulo: 'What to bring',
        contenido: [
          { lista: [
            'Miniatures **painted in at least three colours** with finished bases. As far as possible, they should represent their faction and equipment.',
            'Your faction’s battle board, SAGA dice, six-sided dice, fatigue markers and SAGA measuring sticks in centimetres.',
          ] },
        ],
      },
      {
        id: 'emparejamientos',
        mismaPagina: true,
        titulo: 'Pairings',
        contenido: [
          { p: 'First-round pairings will be **random**. The organisers may adjust them to avoid, as far as possible, teams from the same club or city facing each other. From the second round onwards, **team Swiss pairings** will be used.' },
          { p: 'Pairings are based on each team’s overall standing, calculated from the results of its three players. Individual standings within each age do not affect pairings.' },
        ],
      },
      {
        id: 'puntuacion',
        titulo: 'Scoring and tie-breakers',
        contenido: [
          { h: 'Result of each game' },
          { p: 'A win requires a **lead of at least 3 scenario points**. If the difference is smaller, the game is a draw. Depending on the mission, massacre, survival, conquest or other specific objectives will be counted.' },
          { tabla: {
            columnas: ['Result or action', 'Victory points'],
            filas: [['Win', '3'], ['Draw', '1'], ['Loss', '0'], ['Killing the enemy Warlord', '+1']],
          } },
          { p: 'In every game, tournament points (as per the Tournament Booklet), massacre points and Warlords killed are also recorded, whatever the scenario.' },
          { h: 'Overall team standings' },
          { p: 'The results of the three team members are added together. The team with the highest total is crowned champion. Ties are broken by the next criterion. In every case, the higher figure ranks better.' },
          { tabla: {
            columnas: ['Order', 'Criterion'],
            filas: [['1st', 'Victory points'], ['2nd', 'Tournament points'], ['3rd', 'Massacre points'], ['4th', 'Number of Warlords killed']],
          } },
        ],
      },
      {
        id: 'horarios',
        titulo: 'Tournament schedule',
        soloDocumento: true,
        contenido: [
          { h: 'Saturday 29 May' },
          { tabla: {
            columnas: ['Time', 'Activity', 'Duration'],
            filas: [
              ['09:00–09:30', 'Registration and welcome', '30 min'],
              ['09:45–11:15', 'Round 1 · Blitz', '1 h 30 min'],
              ['11:30–14:00', 'Round 2 · 6 points', '2 h 30 min'],
              ['14:00–15:00', 'Lunch · Pre-ordered sandwiches', '1 h'],
              ['15:00–16:30', 'Round 3 · Blitz', '1 h 30 min'],
              ['16:30–19:00', 'Round 4 · 6 points', '2 h 30 min'],
            ],
            pie: 'After round 4, the Invisible Warlord exchange takes place and its prize is awarded, followed by an optional social dinner.',
          } },
          { h: 'Sunday 30 May' },
          { tabla: {
            columnas: ['Time', 'Activity', 'Duration'],
            filas: [
              ['09:00', 'Players arrive', '—'],
              ['09:15–10:45', 'Round 5 · Blitz', '1 h 30 min'],
              ['10:45–11:00', 'Warband set-up', '15 min'],
              ['11:00–11:30', 'Armies on Parade · Display and voting', '30 min'],
              ['11:30–14:00', 'Round 6 · 6 points', '2 h 30 min'],
              ['14:15–15:00', 'Prize-giving', '45 min'],
            ],
          } },
          { nota: 'Please be **on time** so that every round can start as scheduled.' },
        ],
      },
      {
        id: 'premios',
        titulo: 'Prizes and categories',
        soloDocumento: true,
        contenido: [
          { p: 'The organisers will spend **all entry fees on prizes**.' },
          { h: 'Overall team standings' },
          { p: 'The top three teams will receive gold, silver and bronze respectively. The last-placed team will receive the **Wooden Spoon**.' },
          { h: 'Individual prizes by age' },
          { p: 'The following two prizes will be awarded in each of the three ages.' },
          { tabla: {
            columnas: ['Prize', 'Main criterion', 'Tie-breaker'],
            filas: [
              ['Warlord Slayer', 'Most Warlords killed. Other heroes do not count.', 'Most massacre points.'],
              ['Bloodthirsty', 'Most massacre points.', 'Most Warlords killed.'],
            ],
          } },
          { h: 'Painting · Armies on Parade' },
          { p: 'On Sunday, from 11:00 to 11:30, between rounds 5 and 6, those who wish to take part will display their full warband on the table. Warbands from all ages compete together for the three painting prizes.' },
          { p: 'You may use the table’s terrain, sharing it with your opponent if you both need it. You may also bring a diorama, a display tray or your own decoration. If in doubt, check with the organisers beforehand.' },
          { p: 'Each player may visit the display and vote for three different warbands, from any age, giving one medal to each.' },
          { medallas: [{ nombre: 'Gold', puntos: '3 points' }, { nombre: 'Silver', puntos: '2 points' }, { nombre: 'Bronze', puntos: '1 point' }] },
          { p: 'The three warbands with the most points win. The organisers will break ties. Players competing for the prize, or with a team-mate among the tied contenders, will abstain.' },
        ],
      },
      {
        id: 'actividades',
        titulo: 'Invisible Warlord and dinner',
        soloDocumento: true,
        contenido: [
          { caja: { img: 'img/barbaro.jpg', titulo: 'The Invisible Warlord · Optional', contenido: [
            { p: 'Bring a SAGA Warlord from any age, on foot or mounted, fully painted and fit for play. Fantasy miniatures and models that cannot be used in a game are not allowed.' },
            { p: 'The organisers will pair you with another participant. **The exchange is final:** each of you keeps the other’s miniature.' },
            { enlaces: [{ texto: `Sign up: ${email}`, url: `mailto:${email}?subject=Invisible%20Warlord` }] },
          ] } },
          { h: 'Social dinner' },
          { p: 'On Saturday, after the Invisible Warlord, participants who wish can stay and have dinner together.' },
        ],
      },
      {
        id: 'arbitraje',
        titulo: 'Judging and organisers’ responsibility',
        contenido: [
          { h: 'Judging and rules questions' },
          { p: 'Try to reach an agreement at the table. If the question remains, go to **Ángel “Gakis”**, head judge, or **Alfredo Carda “Euromonkey”**, member of the organising team. Volunteers may help judge nearby tables for a single round.' },
          { p: 'The head judge will settle disagreements on rules interpretation. Their decision will be **impartial, final and not open to appeal** during the tournament.' },
          { h: 'Organisers’ responsibility' },
          { p: 'The organisers will make sure the schedule is kept and the event runs smoothly. They will settle exceptional cases and situations not covered by the rules or this rules pack. If there is disagreement on such situations, the head organiser will decide.' },
          { p: 'Decisions are binding during the tournament. After the event, the organisers will be open to dialogue and constructive criticism.' },
          { p: 'The organisers may amend this rules pack to improve gameplay or the running of the tournament, and will inform registered teams of any change.' },
          { cierre: { titulo: 'We are here to have fun!', texto: 'We ask for sportsmanship, camaraderie and good humour at every table.' } },
        ],
      },
      {
        id: 'equipo',
        titulo: 'Organising team',
        soloDocumento: true,
        contenido: [
          { persona: { nombre: 'Aitor “Syberia”', rol: 'Lead organiser', img: 'img/vikingo.jpg', bio: 'A veteran player and one of the pillars of the Spanish SAGA community, always ready to debate factions and give warband advice. He brought the organising team together and will also compete. In his own words: “That’s why I set out to organise it: to play it and win it!”' } },
          { persona: { nombre: 'Miguel “Macklaw”', rol: 'Project coordination', img: 'img/romano.jpg', bio: 'From Eindhoven, in the Netherlands, he coordinates logistics and keeps a team spread across three countries in touch. He will also play in the tournament.' } },
          { persona: { nombre: 'Alfredo Carda “Euromonkey”', rol: 'Editorial coordination', img: 'img/caballero.jpg', bio: 'He works for the European Union institutions in Brussels. He writes the rules pack and handles rules matters. He has also championed initiatives such as Armies on Parade.' } },
          { persona: { nombre: 'David “Rocas”', rol: 'Web development', img: 'img/templario.jpg', bio: 'He designed Gestión de Torneos, the platform we use to register warbands, organise pairings and publish the standings. As a veteran player, he knows the challenge of leading each age’s hardest warbands to victory.' } },
          { persona: { nombre: 'Ángel “Gakis”', rol: 'Head judge', img: 'img/hoplita.jpg', bio: 'He has run SAGA leagues at Club 7.º Grado in Madrid and narrative tournaments at Freak Wars and 7G, even with Roman triremes! This time he puts the dice aside to focus on judging.' } },
        ],
      },
    ],
  },
}
