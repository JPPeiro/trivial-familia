/**
 * BANCO DE PREGUNTAS - TRIVIAL PURSUIT EDICIÓN FAMILIA
 * Enfoque: Cultura general internacional + España (sin localismos cerrados de otros países).
 * Equilibrio generacional: Mezcla referencias de los 70-80-90 (62-67 años) y 2000-actualidad (20-22 años).
 *
 * Estructura:
 * window.TRIVIAL_QUESTIONS = {
 *   "Fácil": { geografia: [...], entretenimiento: [...], historia: [...], arte: [...], ciencias: [...], deportes: [...] },
 *   "Normal": { ... },
 *   "Difícil": { ... }
 * };
 *
 * Puedes añadir tantas preguntas { q: "...", a: "..." } como quieras en cada lista.
 */

window.TRIVIAL_QUESTIONS = {
  "Fácil": {
    geografia: [
      { q: "¿Cuál es la capital de España?", a: "Madrid" },
      { q: "¿En qué continente se encuentra Egipto?", a: "África" },
      { q: "¿Cuál es el río más largo de España (solo por territorio español)?", a: "El río Ebro" },
      { q: "¿Qué océano baña la costa oeste de Portugal?", a: "El océano Atlántico" },
      { q: "¿Cuál es la capital de Italia?", a: "Roma" },
      { q: "¿En qué provincia está la Sagrada Familia?", a: "Barcelona" },
      { q: "¿Qué cordillera separa España de Francia?", a: "Los Pirineos" },
      { q: "¿Cuál es la isla más grande de las Islas Canarias?", a: "Tenerife" },
      { q: "¿Cuál es la capital de Francia?", a: "París" },
      { q: "¿En qué comunidad autónoma se encuentra Sevilla?", a: "Andalucía" }
    ],
    entretenimiento: [
      { q: "¿Cómo se llama el ogro verde de las películas de animación?", a: "Shrek" },
      { q: "¿Qué famoso cantante español cantaba 'Mi gran noche' y 'Escándalo'?", a: "Raphael" },
      { q: "¿En qué famosa serie española salían Antonio Recio y Enrique Pastor?", a: "La que se avecina" },
      { q: "¿Cómo se llama el grupo español formado por los hermanos David y José Muñoz?", a: "Estopa" },
      { q: "¿Qué mítica serie española de los 70 trataba sobre las aventuras de unos niños en Nerja?", a: "Verano Azul" },
      { q: "¿Qué plataforma de streaming tiene un logo con una 'N' roja?", a: "Netflix" },
      { q: "¿Cómo se llama el muñeco de nieve de la película 'Frozen'?", a: "Olaf" },
      { q: "¿Qué cantante valenciano es famoso por 'Ave María' y 'Bulería'?", a: "David Bisbal" },
      { q: "¿En qué película de Disney sale el rey león Simba?", a: "El Rey León" },
      { q: "¿Qué concurso de televisión español tiene un rosco con letras del abecedario?", a: "Pasapalabra" }
    ],
    historia: [
      { q: "¿En qué año llegó Cristóbal Colón a América?", a: "1492" },
      { q: "¿En qué ciudad española se celebraron los Juegos Olímpicos de 1992?", a: "Barcelona" },
      { q: "¿Qué antiguo pueblo construyó las pirámides de Giza?", a: "Los egipcios" },
      { q: "¿Cómo se llamaba la moneda de España antes del euro?", a: "La peseta" },
      { q: "¿En qué año empezó a circular el euro en España?", a: "2002" },
      { q: "¿Quién fue el primer rey de la democracia española actual?", a: "Juan Carlos I" },
      { q: "¿En qué año cayó el Muro de Berlín?", a: "1989" },
      { q: "¿Qué famoso imperio dominó gran parte de Europa desde Roma?", a: "El Imperio Romano" },
      { q: "¿En qué año comenzó la Segunda Guerra Mundial?", a: "1939" },
      { q: "¿Qué día se celebra la Fiesta Nacional de España?", a: "12 de octubre" }
    ],
    arte: [
      { q: "¿Quién escribió 'Don Quijote de la Mancha'?", a: "Miguel de Cervantes" },
      { q: "¿Quién pintó el famoso cuadro 'Guernica'?", a: "Pablo Picasso" },
      { q: "¿En qué museo de Madrid se encuentra 'Las Meninas'?", a: "Museo del Prado" },
      { q: "¿Quién pintó 'La Gioconda' (Mona Lisa)?", a: "Leonardo da Vinci" },
      { q: "¿Qué pintor catalán es famoso por sus relojes blandos y su bigote?", a: "Salvador Dalí" },
      { q: "¿Quién escribió la saga de libros de 'Harry Potter'?", a: "J. K. Rowling" },
      { q: "¿Quién pintó 'La noche estrellada'?", a: "Vincent van Gogh" },
      { q: "¿Qué arquitecto diseñó la Sagrada Familia y el Park Güell?", a: "Antoni Gaudí" },
      { q: "¿Qué famoso poeta granadino escribió 'Romancero Gitano'?", a: "Federico García Lorca" },
      { q: "¿Quién escribió 'Romeo y Julieta'?", a: "William Shakespeare" }
    ],
    ciencias: [
      { q: "¿Cuál es el planeta más grande del sistema solar?", a: "Júpiter" },
      { q: "¿Cuál es la fórmula química del agua?", a: "H2O" },
      { q: "¿Cuántos minutos tiene una hora?", a: "60 minutos" },
      { q: "¿Cuál es el animal terrestre más rápido del mundo?", a: "El guepardo" },
      { q: "¿Qué gas necesitamos respirar los humanos para vivir?", a: "Oxígeno" },
      { q: "¿Cuántas patas tiene una araña?", a: "8 patas" },
      { q: "¿Cuál es la estrella más cercana a la Tierra?", a: "El Sol" },
      { q: "¿Cómo se llama el proceso por el que las plantas fabrican su alimento con la luz?", a: "Fotosíntesis" },
      { q: "¿Qué órgano del cuerpo humano bombea la sangre?", a: "El corazón" },
      { q: "¿En qué estación del año caen las hojas de muchos árboles?", a: "Otoño" }
    ],
    deportes: [
      { q: "¿Cuántos jugadores tiene un equipo de fútbol en el campo?", a: "11 jugadores" },
      { q: "¿Qué tenista español ha ganado 14 veces Roland Garros?", a: "Rafa Nadal" },
      { q: "¿Cada cuántos años se celebran los Juegos Olímpicos de verano?", a: "Cada 4 años" },
      { q: "¿En qué deporte se encesta un balón en una canasta?", a: "Baloncesto" },
      { q: "¿Qué piloto español ganó dos mundiales de Fórmula 1 en 2005 y 2006?", a: "Fernando Alonso" },
      { q: "¿De qué color es la tarjeta que expulsa a un jugador en fútbol?", a: "Roja" },
      { q: "¿En qué año ganó España su primer Mundial de fútbol masculino?", a: "2010" },
      { q: "¿Cuántos aros tiene la bandera olímpica?", a: "5 aros" },
      { q: "¿Qué deporte practica Carlos Alcaraz?", a: "Tenis" },
      { q: "¿En qué deporte se utiliza una raqueta y una pelota amarilla?", a: "Tenis" }
    ]
  },

  "Normal": {
    geografia: [
      { q: "¿Cuál es la capital de Australia?", a: "Canberra" },
      { q: "¿En qué país se encuentra la ciudad antigua de Petra?", a: "Jordania" },
      { q: "¿Cuál es el pico más alto de la península ibérica?", a: "El Mulhacén" },
      { q: "¿Qué estrecho separa España de Marruecos?", a: "El estrecho de Gibraltar" },
      { q: "¿Cuál es la capital de Portugal?", a: "Lisboa" },
      { q: "¿Qué mar baña las costas de Valencia y Cataluña?", a: "El mar Mediterráneo" },
      { q: "¿En qué provincia española se encuentra la Mezquita-Catedral?", a: "Córdoba" },
      { q: "¿Cuál es el país más grande del mundo por superficie?", a: "Rusia" },
      { q: "¿Cuál es la capital de Japón?", a: "Tokio" },
      { q: "¿En qué país se encuentra el lago Titicaca junto a Perú?", a: "Bolivia" }
    ],
    entretenimiento: [
      { q: "¿Qué grupo español de los 80 cantaba 'Hijo de la Luna' y 'Hoy no me puedo levantar'?", a: "Mecano" },
      { q: "¿Cómo se llama el protagonista de la saga de videojuegos 'The Legend of Zelda'?", a: "Link" },
      { q: "¿Quién dirigió la película 'El laberinto del fauno'?", a: "Guillermo del Toro" },
      { q: "¿Qué canción de Rosalía junto a J Balvin ganó un Grammy Latino en 2019?", a: "Con Altura" },
      { q: "¿Qué presentador español conducía el mítico 'Un, dos, tres... responda otra vez' en su primera etapa?", a: "Kiko Ledgard" },
      { q: "¿Qué película de animación ganó el primer Óscar de la historia en esa categoría?", a: "Shrek (2001)" },
      { q: "¿Qué banda de rock cantaba 'Bohemian Rhapsody'?", a: "Queen" },
      { q: "¿Cómo se llama la serie española ambientada en un pueblo ficticio llamado San Genaro?", a: "Cuéntame cómo pasó" },
      { q: "¿Quién interpreta a Iron Man en el Universo Cinematográfico de Marvel?", a: "Robert Downey Jr." },
      { q: "¿Qué cantante español es conocido como 'El Divo de Linares'?", a: "Raphael" }
    ],
    historia: [
      { q: "¿En qué año murió Francisco Franco?", a: "1975" },
      { q: "¿Qué imperio construyó Machu Picchu?", a: "El Imperio Inca" },
      { q: "¿En qué año se aprobó la Constitución española actual?", a: "1978" },
      { q: "¿En qué ciudad se hundió el Titanic en 1912? (¿En qué océano?)", a: "En el océano Atlántico Norte" },
      { q: "¿Quién fue el primer presidente de los Estados Unidos?", a: "George Washington" },
      { q: "¿Qué famosa exposición universal se celebró en Sevilla en 1992?", a: "La Expo 92" },
      { q: "¿Qué tratado dio origen a la Unión Europea en 1992?", a: "El Tratado de Maastricht" },
      { q: "¿En qué año llegó el ser humano a la Luna por primera vez?", a: "1969" },
      { q: "¿Quién fue el famoso navegante que dio la primera vuelta al mundo (junto a Magallanes)?", a: "Juan Sebastián Elcano" },
      { q: "¿Qué ciudad española fue sede de la Expo de 2008?", a: "Zaragoza" }
    ],
    arte: [
      { q: "¿Quién pintó 'La persistencia de la memoria'?", a: "Salvador Dalí" },
      { q: "¿En qué museo de París se encuentra la Mona Lisa?", a: "Museo del Louvre" },
      { q: "¿Quién escribió 'Cien años de soledad'?", a: "Gabriel García Márquez" },
      { q: "¿Quién compuso 'Las cuatro estaciones'?", a: "Antonio Vivaldi" },
      { q: "¿Qué pintor aragonés pintó 'Los fusilamientos del 3 de mayo'?", a: "Francisco de Goya" },
      { q: "¿Quién escribió 'La sombra del viento'?", a: "Carlos Ruiz Zafón" },
      { q: "¿En qué ciudad italiana se encuentra el David de Miguel Ángel?", a: "Florencia" },
      { q: "¿Quién pintó 'El jardín de las delicias'?", a: "El Bosco" },
      { q: "¿Qué escritor español ganó el Premio Nobel de Literatura en 1989?", a: "Camilo José Cela" },
      { q: "¿Qué instrumento musical tocaba Paco de Lucía?", a: "La guitarra flamenca" }
    ],
    ciencias: [
      { q: "¿Cuál es el símbolo químico del oro?", a: "Au" },
      { q: "¿Qué hueso del cuerpo humano es el más largo?", a: "El fémur" },
      { q: "¿Cuál es la velocidad aproximada de la luz en el vacío?", a: "300.000 km/s" },
      { q: "¿Qué planeta es conocido como el 'planeta rojo'?", a: "Marte" },
      { q: "¿Cuántos cromosomas tiene una célula humana normal?", a: "46 cromosomas (23 pares)" },
      { q: "¿Qué científico formuló la teoría de la relatividad?", a: "Albert Einstein" },
      { q: "¿Qué vitamina se obtiene principalmente gracias a la luz del sol?", a: "Vitamina D" },
      { q: "¿Cuál es el metal más abundante en la corteza terrestre?", a: "El aluminio" },
      { q: "¿Qué instrumento se usa para medir la presión atmosférica?", a: "El barómetro" },
      { q: "¿En qué unidad se mide la frecuencia del sonido?", a: "Hercios (Hz)" }
    ],
    deportes: [
      { q: "¿En qué deporte se utiliza un 'shuttlecock' o volante?", a: "Bádminton" },
      { q: "¿Qué ciclista español ganó cinco Tours de Francia seguidos entre 1991 y 1995?", a: "Miguel Induráin" },
      { q: "¿Cuántos puntos vale un triple en baloncesto?", a: "3 puntos" },
      { q: "¿Qué selección ganó el Mundial de fútbol femenino en 2023?", a: "España" },
      { q: "¿En qué ciudad española está el estadio de Mestalla?", a: "Valencia" },
      { q: "¿Cuántos sets hay que ganar en un partido masculino de Grand Slam de tenis?", a: "3 sets (al mejor de 5)" },
      { q: "¿Qué piloto español ganó el título de MotoGP con Honda en su año de debut (2013)?", a: "Marc Márquez" },
      { q: "¿Qué jugador de baloncesto español llevó el número 16 en Los Angeles Lakers?", a: "Pau Gasol" },
      { q: "¿Cómo se llama el estadio del Real Betis Balompié?", a: "Benito Villamarín" },
      { q: "¿Cuántos metros tiene una carrera de maratón?", a: "42,195 kilómetros (42.195 m)" }
    ]
  },

  "Difícil": {
    geografia: [
      { q: "¿Cuál es la capital de Kazajistán?", a: "Astaná" },
      { q: "¿Qué río europeo atraviesa más países?", a: "El río Danubio" },
      { q: "¿En qué comunidad autónoma está el Parque Nacional de Ordesa y Monte Perdido?", a: "Aragón" },
      { q: "¿Cuál es la montaña más alta de África?", a: "El Kilimanjaro" },
      { q: "¿Qué país tiene más husos horarios en el mundo?", a: "Francia (contando sus territorios de ultramar)" },
      { q: "¿Cuál es la capital de Islandia?", a: "Reikiavik" },
      { q: "¿Qué país está entre Rumanía y Ucrania y tiene como capital Chisináu?", a: "Moldavia" },
      { q: "¿Cuál es el punto más profundo conocido de los océanos?", a: "El abismo Challenger (Fosa de las Marianas)" },
      { q: "¿En qué provincia española se encuentra la comarca de las Médulas?", a: "León" },
      { q: "¿Qué desierto es el más árido del mundo?", a: "El desierto de Atacama" }
    ],
    entretenimiento: [
      { q: "¿En qué año se estrenó la primera película de 'Star Wars' en España?", a: "1977" },
      { q: "¿Qué actor español ganó el Óscar a Mejor Actor de Reparto por 'No es país para viejos'?", a: "Javier Bardem" },
      { q: "¿Cómo se llama el álbum de Radio Futura publicado en 1984 con el tema 'Escuela de calor'?", a: "La ley del desierto / La ley del mar" },
      { q: "¿Quién dirigió la película 'Parásitos', ganadora del Óscar en 2020?", a: "Bong Joon-ho" },
      { q: "¿En qué videojuego aparece la ciudad ficticia de 'Rapture'?", a: "BioShock" },
      { q: "¿Qué director español ganó el Óscar a la mejor película extranjera por 'Todo sobre mi madre'?", a: "Pedro Almodóvar" },
      { q: "¿Cómo se llamaba el robot protagonista de la película de Pixar 'WALL·E'?", a: "WALL·E (Waste Allocation Load Lifter: Earth-Class)" },
      { q: "¿Qué actriz interpretó a la teniente Ripley en la saga 'Alien'?", a: "Sigourney Weaver" },
      { q: "¿En qué año ganó España su primer festival de Eurovisión con Massiel?", a: "1968" },
      { q: "¿Cómo se llama el personaje interpretado por Bryan Cranston en 'Breaking Bad'?", a: "Walter White (Heisenberg)" }
    ],
    historia: [
      { q: "¿En qué año comenzó la Guerra de la Independencia española?", a: "1808" },
      { q: "¿Qué civilización antigua inventó el sistema de escritura cuneiforme?", a: "Los sumerios" },
      { q: "¿Qué reina de España fue conocida como 'La Católica'?", a: "Isabel I de Castilla" },
      { q: "¿En qué año tuvo lugar el intento de golpe de Estado del 23-F en España?", a: "1981" },
      { q: "¿Qué batalla de 1805 supuso una gran derrota naval para la armada franco-española frente a Nelson?", a: "La batalla de Trafalgar" },
      { q: "¿Quién fue el último emperador del Imperio Romano de Occidente?", a: "Rómulo Augústulo" },
      { q: "¿En qué ciudad se firmó el tratado que puso fin a la Primera Guerra Mundial?", a: "Versalles" },
      { q: "¿Qué rey español abdicó en 1556 dividiendo su imperio entre Felipe II y Fernando I?", a: "Carlos I de España (Carlos V)" },
      { q: "¿En qué año se descubrió la tumba de Tutankamón?", a: "1922" },
      { q: "¿Qué filósofo griego fue tutor de Alejandro Magno?", a: "Aristóteles" }
    ],
    arte: [
      { q: "¿Qué autor escribió 'La Regenta'?", a: "Leopoldo Alas 'Clarín'" },
      { q: "¿Quién compuso la ópera 'Carmen'?", a: "Georges Bizet" },
      { q: "¿En qué ciudad se encuentra la obra 'La última cena' de Leonardo da Vinci?", a: "Milán" },
      { q: "¿Quién pintó 'El tres de mayo de 1808' y también 'Saturno devorando a su hijo'?", a: "Francisco de Goya" },
      { q: "¿Qué arquitecto diseñó el Museo Guggenheim de Bilbao?", a: "Frank Gehry" },
      { q: "¿Qué poeta español escribió 'Campos de Castilla'?", a: "Antonio Machado" },
      { q: "¿Quién escribió la novela '1984'?", a: "George Orwell" },
      { q: "¿Qué movimiento artístico lideró Salvador Dalí junto a André Breton?", a: "El Surrealismo" },
      { q: "¿Quién pintó 'La rendición de Breda' (Las lanzas)?", a: "Diego Velázquez" },
      { q: "¿Qué músico alemán compuso la 'Novena Sinfonía' estando prácticamente sordo?", a: "Ludwig van Beethoven" }
    ],
    ciencias: [
      { q: "¿Cuál es el elemento químico con símbolo 'W'?", a: "Wolframio (Tungsteno)" },
      { q: "¿Qué científico español ganó el Premio Nobel de Medicina en 1906 por la doctrina de la neurona?", a: "Santiago Ramón y Cajal" },
      { q: "¿Qué parte de la célula contiene el material genético principal (ADN)?", a: "El núcleo" },
      { q: "¿Cuál es el gas más abundante en la atmósfera terrestre?", a: "El nitrógeno (aprox. 78%)" },
      { q: "¿En qué escala se mide la dureza de los minerales?", a: "Escala de Mohs" },
      { q: "¿Qué planeta del sistema solar gira en sentido contrario (retrógrado) respecto a la mayoría?", a: "Venus" },
      { q: "¿Quién descubrió la penicilina en 1928?", a: "Alexander Fleming" },
      { q: "¿Cuál es el pH neutro del agua pura a 25 °C?", a: "7" },
      { q: "¿Qué científico español ganó el Nobel de Medicina en 1959 junto a Arthur Kornberg?", a: "Severo Ochoa" },
      { q: "¿Cómo se llama el efecto por el que cambia la frecuencia de una onda cuando se mueve la fuente?", a: "Efecto Doppler" }
    ],
    deportes: [
      { q: "¿Quién fue el primer piloto español en ganar un Gran Premio de Fórmula 1?", a: "Fernando Alonso (Hungría 2003)" },
      { q: "¿Qué ciclista español ganó el Tour de Francia en 1988?", a: "Pedro Delgado" },
      { q: "¿En qué ciudad se celebraron los primeros Juegos Olímpicos modernos en 1896?", a: "Atenas" },
      { q: "¿Qué jugador tiene más goles en la historia de la Champions League hasta 2025?", a: "Cristiano Ronaldo" },
      { q: "¿Cuántos jugadores juegan por equipo en la pista en fútbol sala?", a: "5 jugadores" },
      { q: "¿Qué atleta española ganó el oro olímpico en salto de altura en Río 2016?", a: "Ruth Beitia" },
      { q: "¿Qué deporte olímpico combina esquí de fondo y tiro con rifle?", a: "Biatlón" },
      { q: "¿En qué año ganó el Valencia CF su último título de Liga española?", a: "2004" },
      { q: "¿Cuál es el nombre del torneo más antiguo del mundo de tenis?", a: "Wimbledon (1877)" },
      { q: "¿Qué nadadora española ganó 4 medallas olímpicas entre Londres 2012 y Río 2016?", a: "Mireia Belmonte" }
    ]
  }
};