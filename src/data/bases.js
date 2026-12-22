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
const faqEs = 'https://jugandosaga.blogspot.com/'
const faqEn = 'https://www.studio-tomahawk.com/en/saga/'
const booklet = 'https://www.studio-tomahawk.com/dl/EN_Tournament_Booklet.pdf'


// Versión de las bases (sale en la portada del documento y del PDF)
const version = 'v1.0 · 12.2026'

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
      version: `Bases ${version}`,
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
          { p: 'El torneo se disputará por equipos de tres jugadores, cada uno de los cuales **jugará en la misma época durante todo el torneo**. Cada equipo deberá contar obligatoriamente con un representante de cada una de las tres épocas.' },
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
          { p: 'El torneo constará de **cinco rondas de juego**: tres el sábado y dos el domingo.' },
          { p: 'Cada jugador disputará **cinco partidas normales a 6 puntos** de 2 horas y 30 minutos como máximo. Los jugadores elegirán las unidades de su lista de 7 puntos (6 + 1 de mercenarios) conforme al apartado «Composición de las bandas».' },
          { h: 'Escenarios y escenografía' },
          { p: 'Se jugarán **cinco escenarios escogidos por la organización**, uno por ronda, que buscarán ofrecer diferentes retos y formas de jugar variadas. Se anunciarán más adelante.' },
          { p: 'Cada escenario determinará sus reglas de escenografía. Habrá un límite general de **seis elementos por mesa**, debido a las limitaciones logísticas y materiales de un torneo de este tamaño.' },
        ],
      },
      {
        id: 'inscripcion',
        titulo: 'Inscripción y pago',
        contenido: [
          { h: 'Solicitud de inscripción' },
          { p: 'Los equipos interesados deberán completar el formulario de registro. Un integrante de cada equipo deberá actuar como **capitán** y representante del equipo.' },
          { p: 'Quienes no dispongan de un equipo completo podrán contactar con la organización para que intente ponerlos en contacto con otros jugadores.' },
          { p: 'La organización confirmará las solicitudes **por orden de llegada** y enviará al capitán de cada equipo las instrucciones de pago por correo electrónico.' },
          { h: 'Cuota y plazo de pago' },
          { p: 'La inscripción tendrá un coste de **100 € por equipo de tres personas** e incluirá la comida del sábado (bocatas y bebidas). El plazo de pago finalizará el **viernes 22 de enero de 2027** o antes si se cubren las 14 plazas.' },
          { h: 'Registro de bandas' },
          { p: 'La semana anterior al torneo (**entre el 17 y el 23 de mayo**), la organización pedirá a los capitanes que confirmen la época, la banda y la subfacción de cada jugador. Los capitanes podrán acceder a la plataforma Gestión de Torneos desde el enlace.' },
          { enlaces: [{ texto: 'Formulario de inscripción', url: formulario }, { texto: 'Gestión de Torneos', url: gestion }] },
        ],
      },
      {
        id: 'reglas',
        titulo: 'Reglamento y FAQ',
        contenido: [
          { p: 'Se aplicarán el Reglamento SAGA, el Libro de Batallas, los libros de cada época, el libro de torneo y las **FAQ oficiales de Studio Tomahawk**. En caso de discrepancia entre versiones lingüísticas del reglamento o de las FAQ, **prevalecerá la versión en castellano**. Si no hay traducción oficial al castellano, se usará la traducción oficial inglesa o francesa, a juicio del jefe de árbitros.' },
          { p: 'El **23 de mayo de 2027** será la fecha límite para aceptar actualizaciones de las FAQ publicadas por Studio Tomahawk. Las FAQ publicadas después de esa fecha no tendrán validez para el torneo.' },
          { enlaces: [
            { texto: 'FAQ en castellano', url: faqEs },
            { texto: 'FAQ en inglés', url: faqEn },
            { texto: 'Libro de torneo', url: booklet },
          ] },
          { h: 'Si una banda deja de generar dados SAGA' },
          { p: 'Se aplicará la regla «No more Saga Dice?» del Tournament Booklet V2 (enero de 2025, P2, página 3 del PDF), que prevalecerá sobre la del reglamento general: **la partida terminará inmediatamente** si, al comenzar su turno, una banda no genera dados SAGA. Además, se registrarán los puntos de masacre acumulados hasta ese momento.' },
        ],
      },
      {
        id: 'bandas',
        titulo: 'Composición de las bandas',
        contenido: [
          { h: 'Listas de 6 + 1 puntos' },
          { p: 'Cada jugador debe inscribir **6 puntos de banda y 1 punto adicional obligatorio de mercenarios** de su época.' },
          { p: 'La lista debe indicar la facción, la subfacción (por ejemplo, godos – ostrogodos), la distribución de los 6 puntos (por ejemplo, 2 puntos de guardias, 1 punto de levas, etc.) y la unidad mercenaria, elegida legalmente entre las permitidas para su facción y época. La unidad mercenaria será la misma durante todo el torneo.' },
          { p: 'Se utilizarán puntos enteros, salvo para unidades de medio punto como el cañón o la manubalista.' },
          { h: 'Selección antes de cada partida' },
          { p: 'El uso de la unidad mercenaria en cada partida es opcional. Cada jugador lo decidirá antes del despliegue. Si la incluye, su punto cuenta dentro del límite de la partida y sustituye a 1 punto de la banda.' },
          { tabla: {
            columnas: ['Sin mercenarios', 'Con mercenarios'],
            filas: [['6 puntos de banda', '5 de banda + 1 de mercenarios']],
          } },
          { h: 'Ajustes y excepciones' },
          { p: 'El cañón no cuenta como unidad mercenaria a efectos del límite de reclutamiento (Libro de Caballería, pág. 79).' },
          { p: 'Al desplegar en cada partida, la composición de la lista podrá variar en 0,5 puntos según «Personalizando tu banda» (Reglamento SAGA, edición de 2022, pág. 47).' },
          { h: 'Ejemplo de selección de unidades (6 + 1)' },
          { tabla: {
            columnas: ['Lista o partida', 'Guardias', 'Guerreros', 'Levas', 'Desertores romanos', 'Total'],
            filas: [
              ['Lista completa', '2', '3', '1', '1', '7'],
              ['Con mercenarios', '2', '3', '0', '1', '6'],
              ['Sin mercenarios', '2', '3', '1', '0', '6'],
            ],
            pie: 'Los valores se expresan en puntos. Los desertores romanos son la unidad mercenaria de este ejemplo.',
          } },
          { h: 'Opciones permitidas y restricciones' },
          { lista: [
            'Se admiten todas las bandas de las épocas indicadas y el uso de «Viejos amigos, nuevos enemigos».',
            'Se permiten estandartes en la Edad de las Invasiones, la Edad de los Vikingos y la Edad de las Cruzadas.',
            'En la Edad de los Vikingos se admiten los Skraelings, disponibles en la web de Studio Tomahawk, y se usará la tabla histórica de mercenarios de esa época (la de las FAQ, no la del libro).',
            'Quedan **excluidas** las unidades legendarias, las leyendas de la Caballería y las estratagemas.',
          ] },
        ],
      },
      {
        id: 'materiales',
        titulo: 'Material necesario',
        contenido: [
          { lista: [
            'Miniaturas **pintadas con al menos tres colores** y peanas terminadas. En la medida de lo posible, deben representar la facción y el equipo que llevan (no traigas orcos de Moria para jugar con vikingos, por favor).',
            'Tablero de batalla de tu facción, tus dados SAGA, dados de seis caras, marcadores de fatiga y reglas de medición SAGA en centímetros.',
          ] },
          { p: 'Si hay discrepancias, o si tu rival solo tiene reglas de medición en pulgadas, os invitamos a poneros de acuerdo y, si hace falta, compartir las mismas reglas de medición, como los caballeros que presuponemos que somos todos.' },
        ],
      },
      {
        id: 'emparejamientos',
        titulo: 'Sistema de emparejamientos',
        mismaPagina: true,
        contenido: [
          { p: 'El primer cruce será **aleatorio**. La organización podrá ajustarlo para evitar, en lo posible, enfrentamientos entre equipos del mismo club, ciudad o región. A partir de la segunda ronda se aplicará el **sistema suizo por equipos** (1.º contra 2.º, 3.º contra 4.º, etc.).' },
          { p: 'Para los cruces se utilizará la clasificación general del equipo, calculada a partir de los resultados combinados de sus tres jugadores. Las clasificaciones individuales de cada época no afectan a los emparejamientos ni a la clasificación general final. ¡Es un torneo por equipos!' },
        ],
      },
      {
        id: 'puntuacion',
        titulo: 'Puntuación y desempates',
        contenido: [
          { h: 'Resultado de cada partida: puntos de escenario y de victoria' },
          { p: 'Para ganar se necesita una **ventaja mínima de 3 puntos de escenario**, que se generan según las normas de cada escenario. Si la diferencia es menor, la partida termina en empate. Según el escenario, los puntos de escenario contarán puntos de masacre, supervivencia, conquista u otros objetivos específicos del Reglamento y el Libro de Batallas de SAGA.' },
          { p: 'El resultado de la partida determina los **puntos de victoria** que cada jugador suma al total de su equipo para la clasificación general: 3 por victoria, 1 por empate y 0 por derrota. Además, se gana **1 punto de victoria adicional por eliminar al warlord rival**.' },
          { tabla: {
            columnas: ['Resultado o acción', 'Puntos de victoria'],
            filas: [['Victoria', '3'], ['Empate', '1'], ['Derrota', '0'], ['Eliminar al warlord rival', '+1']],
          } },
          { nota: '**Ejemplo** (de ciencia ficción, con nombres aleatorios que no hacen referencia a personas reales). Juan Pedro y Aitor se enfrentan en la misma época. Aitor suma 26 puntos de escenario y Juan Pedro «solo» 23: una victoria pírrica por el mínimo de 3. Pero Juan Pedro eliminó al warlord de Aitor, y Aitor no consiguió mandar al warlord rival al Valhalla. Resultado: **Aitor 3 puntos de victoria y Juan Pedro 1**. ¿Podría pasar algo así? ¡Lo veremos el 29 y el 30 de mayo en Madrid!' },
          { p: 'En todas las partidas los jugadores anotarán también los **puntos de masacre** y los **warlords eliminados**, con independencia del escenario. Se proporcionarán hojas para apuntar fácilmente la puntuación de cada partida. La organización calculará los **puntos de torneo** según el libro de torneo de Studio Tomahawk, que solo se usarán para los desempates.' },
          { h: 'Clasificación general por equipos' },
          { p: 'Se suman los puntos de victoria de los tres integrantes del equipo. El equipo con más puntos de victoria al acabar el torneo se proclamará **Campeón de España de SAGA**. En caso de empate se aplican los criterios siguientes, en este orden. En todos los casos, la cifra más alta obtiene la mejor posición.' },
          { tabla: {
            columnas: ['Orden', 'Criterio'],
            filas: [
              ['Clasificación', 'Puntos de victoria (3 / 1 / 0, +1)'],
              ['1.er desempate', 'Puntos de torneo'],
              ['2.º desempate', 'Puntos de masacre'],
              ['3.er desempate', 'Número de warlords eliminados'],
            ],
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
              ['09:00', 'Llegada de jugadores', '—'],
              ['09:00–09:30', 'Registro, bienvenida y emparejamientos', '30 min'],
              ['09:30–12:00', 'Ronda 1', '2 h 30 min'],
              ['12:00–12:15', 'Cruces y emparejamientos', '15 min'],
              ['12:15–14:45', 'Ronda 2', '2 h 30 min'],
              ['14:45–15:45', 'Comida (bocadillos por encargo) · Armies on Parade, exposición y votación de pintura', '1 h'],
              ['15:45–18:15', 'Ronda 3', '2 h 30 min'],
              ['18:15–19:00', 'Warlord Invisible (opcional)', '45 min'],
              ['20:00', 'Cierre de Goblintrader Central', '—'],
            ],
          } },
          { nota: '**Cena de confraternización.** El sábado, al terminar la jornada y el Warlord Invisible, habrá una cena opcional. Quienes lo deseen podrán quedarse a cenar juntos y relatar las hazañas del día compartiendo comida y bebida.' },
          { h: 'Domingo 30 de mayo' },
          { tabla: {
            columnas: ['Horario', 'Actividad', 'Duración'],
            filas: [
              ['09:00–09:15', 'Llegada de los jugadores', '15 min'],
              ['09:15–11:45', 'Ronda 4', '2 h 30 min'],
              ['11:45–12:00', 'Cruces y emparejamientos', '15 min'],
              ['12:00–14:30', 'Ronda 5', '2 h 30 min'],
              ['14:30–15:15', 'Entrega de premios', '45 min'],
              ['15:15', 'Fin del torneo', '—'],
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
          { p: 'La organización destinará **toda la recaudación a premios y a los gastos de organización** del torneo. Lo organizamos de manera voluntaria y altruista, por amor al hobby y a la comunidad.' },
          { h: 'Clasificación general por equipos' },
          { p: 'Los tres primeros equipos recibirán oro, plata y bronce, respectivamente, ¡además de la gloria eterna! Los últimos clasificados recibirán la prestigiosa **Cuchara de Palo**.' },
          { h: 'Premios individuales por época' },
          { p: 'Se concederán los dos premios siguientes en cada una de las tres épocas, para los mayores mata warlords y los jugadores más sanguinarios.' },
          { tabla: {
            columnas: ['Premio', 'Criterio principal', 'En caso de empate'],
            filas: [
              ['Mata Warlords', 'Más warlords eliminados. No cuentan otros héroes.', 'Más puntos de masacre.'],
              ['Sanguinario', 'Más puntos de masacre.', 'Más warlords eliminados.'],
            ],
          } },
          { h: 'Pintura · Armies on Parade' },
          { p: 'El **sábado, durante la pausa de la comida (de 14:45 a 15:45)**, al acabar la ronda 2, quienes quieran participar podrán exponer su banda completa sobre la mesa. Las bandas de todas las épocas y de todos los equipos competirán individualmente por los tres premios generales de pintura (oro, plata y bronce).' },
          { p: 'Podéis utilizar la escenografía de la mesa, compartiéndola con el rival si ambos la necesitáis. También podéis traer un diorama, una bandeja de exposición o decoración propia. Si tenéis dudas, consultad antes con la organización.' },
          { p: 'Cada jugador podrá visitar la exposición y votar a tres bandas distintas, de cualquier época, con las medallas que preparará la organización. Deberá asignar una medalla a cada banda:' },
          { medallas: [{ nombre: 'Oro', puntos: '3 puntos' }, { nombre: 'Plata', puntos: '2 puntos' }, { nombre: 'Bronce', puntos: '1 punto' }] },
          { p: 'Ganarán las tres bandas con más puntos. La organización resolverá los empates. Se abstendrán quienes opten al premio o tengan a un compañero de equipo entre los aspirantes empatados.' },
          { caja: { img: 'img/warlord-invisible.jpg', titulo: 'El Warlord Invisible · Participación voluntaria', contenido: [
            { p: 'Trae una miniatura de señor de la guerra de SAGA de cualquier época, a pie o a caballo, pintada por completo y apta para jugar. No se admiten miniaturas de fantasía ni piezas que no puedan usarse en partida.' },
            { p: 'La organización te emparejará con otro participante. Regalarás la miniatura que traigas ¡y a cambio recibirás otra pintada por otro jugador! **El intercambio es definitivo:** cada uno se llevará a casa la miniatura del otro para agrandar su colección.' },
            { enlaces: [{ texto: `Apúntate: ${email}`, url: `mailto:${email}?subject=Warlord%20Invisible` }] },
          ] } },
        ],
      },
      {
        id: 'arbitraje',
        titulo: 'Arbitraje y responsabilidad de la organización',
        contenido: [
          { h: 'Arbitraje y resolución de dudas' },
          { p: 'Comportémonos como caballeros (y damas) de cualquier época. La deportividad no conoce límites temporales y todos amamos el hobby: esto es también un evento social. Si hay dudas sobre la interpretación de una regla o de una situación, intentad llegar a un acuerdo en la mesa.' },
          { p: 'Si la duda persiste, acudid a **Ángel «Gakis»**, jefe de árbitros, o a **Alfredo Carda «Euromonkey»**, miembro de la organización. Otros voluntarios podrán prestar apoyo arbitral en mesas cercanas durante una única ronda.' },
          { p: 'El jefe de árbitros resolverá las discrepancias de interpretación de las reglas. Su decisión será **imparcial, definitiva y no recurrible** durante el torneo. Podrá equivocarse (no somos perfectos) y el debate podrá continuar después del torneo, pero hay unos horarios que cumplir para que todos podamos volver a casa a tiempo.' },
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
      version: `Rules pack ${version}`,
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
          { p: 'The tournament is played by teams of three players, each of whom **plays in the same age for the whole tournament**. Every team must include one player from each of the three ages.' },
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
          { h: 'Games' },
          { p: 'The tournament consists of **five rounds**: three on Saturday and two on Sunday.' },
          { p: 'Each player will play **five standard 6-point games** of up to 2 hours 30 minutes. Players choose their units from their 7-point list (6 + 1 of mercenaries), as set out in “Warband composition”.' },
          { h: 'Scenarios and terrain' },
          { p: 'The organisers will choose **five scenarios**, one per round, offering different challenges and varied ways to play. They will be announced later.' },
          { p: 'Each scenario sets its own terrain rules. There will be a general limit of **six pieces of terrain per table**, due to the logistics and materials needed for a tournament of this size.' },
        ],
      },
      {
        id: 'inscripcion',
        titulo: 'Registration and payment',
        contenido: [
          { h: 'Applying to register' },
          { p: 'Interested teams must fill in the registration form. One member of each team must act as **captain** and team representative.' },
          { p: 'Players without a full team can contact the organisers, who will try to put them in touch with other players.' },
          { p: 'The organisers will confirm applications **in order of arrival** and will email each team captain the payment instructions.' },
          { h: 'Fee and payment deadline' },
          { p: 'Registration costs **€100 per team of three** and includes Saturday lunch (sandwiches and drinks). The payment deadline is **Friday 22 January 2027**, or earlier if all 14 places are filled.' },
          { h: 'Warband registration' },
          { p: 'In the week before the tournament (**17 to 23 May**), the organisers will ask captains to confirm each player’s age, warband and sub-faction. Captains can access the Gestión de Torneos platform through the link.' },
          { enlaces: [{ texto: 'Registration form', url: formulario }, { texto: 'Gestión de Torneos', url: gestion }] },
        ],
      },
      {
        id: 'reglas',
        titulo: 'Rules and FAQ',
        contenido: [
          { p: 'The SAGA Rulebook, the Book of Battles, the books for each age, the Tournament Booklet and the **official Studio Tomahawk FAQ** will apply. Where language versions of the rules or FAQ differ, **the Spanish version prevails**. If there is no official Spanish translation, the official English or French version will be used, at the head judge’s discretion.' },
          { p: '**23 May 2027** is the cut-off date for FAQ updates published by Studio Tomahawk. FAQ published after that date will not apply to the tournament.' },
          { enlaces: [
            { texto: 'FAQ in Spanish', url: faqEs },
            { texto: 'FAQ in English', url: faqEn },
            { texto: 'Tournament Booklet', url: booklet },
          ] },
          { h: 'If a warband stops generating SAGA dice' },
          { p: 'The “No more Saga Dice?” rule from Tournament Booklet V2 (January 2025, P2, page 3 of the PDF) applies and takes precedence over the general rulebook: **the game ends immediately** if a warband generates no SAGA dice at the start of its turn. Massacre points scored up to that moment are also recorded.' },
        ],
      },
      {
        id: 'bandas',
        titulo: 'Warband composition',
        contenido: [
          { h: '6 + 1 point lists' },
          { p: 'Each player must register **6 points of warband plus 1 compulsory additional point of mercenaries** from their age.' },
          { p: 'The list must state the faction, the sub-faction (for example, Goths – Ostrogoths), how the 6 points are allocated (for example, 2 points of Hearthguards, 1 point of Levies, etc.) and the mercenary unit, legally chosen from those allowed for the faction and age. The mercenary unit stays the same for the whole tournament.' },
          { p: 'Whole points are used, except for half-point units such as the cannon or the manuballista.' },
          { h: 'Choosing units before each game' },
          { p: 'Using the mercenary unit is optional in each game. Each player decides before deployment. If included, its point counts towards the game’s limit and replaces 1 point of the warband.' },
          { tabla: {
            columnas: ['Without mercenaries', 'With mercenaries'],
            filas: [['6 points of warband', '5 of warband + 1 of mercenaries']],
          } },
          { h: 'Adjustments and exceptions' },
          { p: 'The cannon does not count as a mercenary unit for recruitment limits (Age of Chivalry, p. 79).' },
          { p: 'When deploying for each game, the list may vary by 0.5 points as per “Customising your warband” (SAGA Rulebook, 2022 edition, p. 47).' },
          { h: 'Example of unit selection (6 + 1)' },
          { tabla: {
            columnas: ['List or game', 'Hearthguards', 'Warriors', 'Levies', 'Roman deserters', 'Total'],
            filas: [
              ['Full list', '2', '3', '1', '1', '7'],
              ['With mercenaries', '2', '3', '0', '1', '6'],
              ['Without mercenaries', '2', '3', '1', '0', '6'],
            ],
            pie: 'Values are in points. The Roman deserters are the mercenary unit in this example.',
          } },
          { h: 'Allowed options and restrictions' },
          { lista: [
            'All warbands of the listed ages are allowed, as is the use of “Old Friends, New Enemies”.',
            'Banners are allowed in Age of Invasions, Age of Vikings and Age of Crusades.',
            'In Age of Vikings, the Skraelings (available on the Studio Tomahawk website) are allowed, and the historical mercenary table for that age is used (the one in the FAQ, not the one in the book).',
            'Legendary units, Legends of Chivalry and stratagems are **not allowed**.',
          ] },
        ],
      },
      {
        id: 'materiales',
        titulo: 'What to bring',
        contenido: [
          { lista: [
            'Miniatures **painted in at least three colours** with finished bases. As far as possible, they should represent their faction and equipment (please don’t bring Moria orcs to play Vikings).',
            'Your faction’s battle board, your SAGA dice, six-sided dice, fatigue markers and SAGA measuring sticks in centimetres.',
          ] },
          { p: 'If there is any disagreement, or your opponent only has measuring sticks in inches, please agree between you and, if needed, share the same set of sticks, like the gentlefolk we assume we all are.' },
        ],
      },
      {
        id: 'emparejamientos',
        titulo: 'Pairings',
        mismaPagina: true,
        contenido: [
          { p: 'First-round pairings will be **random**. The organisers may adjust them to avoid, as far as possible, teams from the same club, city or region facing each other. From the second round onwards, **team Swiss pairings** will be used (1st vs 2nd, 3rd vs 4th, etc.).' },
          { p: 'Pairings are based on each team’s overall standing, calculated from the combined results of its three players. Individual standings within each age do not affect pairings or the final overall standings. It’s a team tournament!' },
        ],
      },
      {
        id: 'puntuacion',
        titulo: 'Scoring and tie-breakers',
        contenido: [
          { h: 'Result of each game: scenario points and victory points' },
          { p: 'A win requires a **lead of at least 3 scenario points**, scored according to each scenario’s rules. If the difference is smaller, the game is a draw. Depending on the scenario, scenario points may count massacre, survival, conquest or other specific objectives from the SAGA Rulebook and Book of Battles.' },
          { p: 'The result of the game sets the **victory points** each player adds to their team’s total for the overall standings: 3 for a win, 1 for a draw and 0 for a loss. You also earn **1 extra victory point for killing the enemy Warlord**.' },
          { tabla: {
            columnas: ['Result or action', 'Victory points'],
            filas: [['Win', '3'], ['Draw', '1'], ['Loss', '0'], ['Killing the enemy Warlord', '+1']],
          } },
          { nota: '**Example** (pure science fiction, with random names that refer to no real people). Juan Pedro and Aitor face each other in the same age. Aitor scores 26 scenario points and Juan Pedro “only” 23: a Pyrrhic victory by the minimum margin of 3. But Juan Pedro killed Aitor’s Warlord, while Aitor failed to send the enemy Warlord to Valhalla. Result: **Aitor 3 victory points, Juan Pedro 1**. Could this really happen? We’ll find out on 29 and 30 May in Madrid!' },
          { p: 'In every game, players also record **massacre points** and **Warlords killed**, whatever the scenario. Score sheets will be provided for each game. The organisers will calculate **tournament points** as per the Studio Tomahawk Tournament Booklet; these are used only to break ties.' },
          { h: 'Overall team standings' },
          { p: 'The victory points of the three team members are added together. The team with the most victory points at the end of the tournament will be crowned **SAGA Champion of Spain**. Ties are broken by the following criteria, in this order. In every case, the higher figure ranks better.' },
          { tabla: {
            columnas: ['Order', 'Criterion'],
            filas: [
              ['Ranking', 'Victory points (3 / 1 / 0, +1)'],
              ['1st tie-breaker', 'Tournament points'],
              ['2nd tie-breaker', 'Massacre points'],
              ['3rd tie-breaker', 'Number of Warlords killed'],
            ],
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
              ['09:00', 'Players arrive', '—'],
              ['09:00–09:30', 'Registration, welcome and pairings', '30 min'],
              ['09:30–12:00', 'Round 1', '2 h 30 min'],
              ['12:00–12:15', 'Pairings', '15 min'],
              ['12:15–14:45', 'Round 2', '2 h 30 min'],
              ['14:45–15:45', 'Lunch (pre-ordered sandwiches) · Armies on Parade, painting display and voting', '1 h'],
              ['15:45–18:15', 'Round 3', '2 h 30 min'],
              ['18:15–19:00', 'Invisible Warlord (optional)', '45 min'],
              ['20:00', 'Goblintrader Central closes', '—'],
            ],
          } },
          { nota: '**Social dinner.** On Saturday, after the day’s games and the Invisible Warlord, there will be an optional dinner. Anyone who wishes can stay to eat together and recount the day’s deeds over food and drink.' },
          { h: 'Sunday 30 May' },
          { tabla: {
            columnas: ['Time', 'Activity', 'Duration'],
            filas: [
              ['09:00–09:15', 'Players arrive', '15 min'],
              ['09:15–11:45', 'Round 4', '2 h 30 min'],
              ['11:45–12:00', 'Pairings', '15 min'],
              ['12:00–14:30', 'Round 5', '2 h 30 min'],
              ['14:30–15:15', 'Prize-giving', '45 min'],
              ['15:15', 'End of the tournament', '—'],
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
          { p: 'The organisers will spend **all entry fees on prizes and on the tournament’s running costs**. We organise it as volunteers, for the love of the hobby and the community.' },
          { h: 'Overall team standings' },
          { p: 'The top three teams will receive gold, silver and bronze respectively, as well as eternal glory! The last-placed team will receive the prestigious **Wooden Spoon**.' },
          { h: 'Individual prizes by age' },
          { p: 'The following two prizes will be awarded in each of the three ages, to the greatest Warlord slayers and the most bloodthirsty players.' },
          { tabla: {
            columnas: ['Prize', 'Main criterion', 'Tie-breaker'],
            filas: [
              ['Warlord Slayer', 'Most Warlords killed. Other heroes do not count.', 'Most massacre points.'],
              ['Bloodthirsty', 'Most massacre points.', 'Most Warlords killed.'],
            ],
          } },
          { h: 'Painting · Armies on Parade' },
          { p: 'On **Saturday, during the lunch break (14:45 to 15:45)**, after round 2, those who wish to take part may display their full warband on the table. Warbands from all ages and all teams compete individually for the three overall painting prizes (gold, silver and bronze).' },
          { p: 'You may use the table’s terrain, sharing it with your opponent if you both need it. You may also bring a diorama, a display tray or your own decoration. If in doubt, check with the organisers beforehand.' },
          { p: 'Each player may visit the display and vote for three different warbands, from any age, using medals provided by the organisers, one medal per warband:' },
          { medallas: [{ nombre: 'Gold', puntos: '3 points' }, { nombre: 'Silver', puntos: '2 points' }, { nombre: 'Bronze', puntos: '1 point' }] },
          { p: 'The three warbands with the most points win. The organisers will break ties. Players competing for the prize, or with a team-mate among the tied contenders, will abstain.' },
          { caja: { img: 'img/warlord-invisible.jpg', titulo: 'The Invisible Warlord · Optional', contenido: [
            { p: 'Bring a SAGA Warlord miniature from any age, on foot or mounted, fully painted and fit for play. Fantasy miniatures and models that cannot be used in a game are not allowed.' },
            { p: 'The organisers will pair you with another participant. You give away the miniature you bring, and in return you receive one painted by another player! **The exchange is final:** each of you takes the other’s miniature home to grow your collection.' },
            { enlaces: [{ texto: `Sign up: ${email}`, url: `mailto:${email}?subject=Invisible%20Warlord` }] },
          ] } },
        ],
      },
      {
        id: 'arbitraje',
        titulo: 'Judging and organisers’ responsibility',
        contenido: [
          { h: 'Judging and rules questions' },
          { p: 'Let’s behave like knights (and ladies) of any age. Sportsmanship knows no era, we all love the hobby, and this is also a social event. If there is a question about a rule or a situation, try to reach an agreement at the table.' },
          { p: 'If the question remains, go to **Ángel “Gakis”**, head judge, or **Alfredo Carda “Euromonkey”**, member of the organising team. Other volunteers may help judge nearby tables for a single round.' },
          { p: 'The head judge will settle disagreements on rules interpretation. Their decision will be **impartial, final and not open to appeal** during the tournament. It may be wrong (we are not perfect) and the debate can carry on after the tournament, but there is a schedule to keep so that everyone can get home on time.' },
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
