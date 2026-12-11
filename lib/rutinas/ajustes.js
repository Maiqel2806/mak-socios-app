/**
 * "Cómo colocarte": dónde van los pies, la apertura de las manos, la altura
 * del asiento o de la polea, etc. Complementa la técnica de cada ejercicio.
 *
 * Se busca por código del motor v4 y, para rutinas del sistema anterior,
 * por el nombre del ejercicio (ver REGLAS_POR_NOMBRE).
 */

const AJUSTES = {
  // ------------------------------------------------------------ Pecho
  press_banca_barra: [
    'Acuéstate con los ojos justo debajo de la barra y los pies firmes en el suelo.',
    'Manos un poco más abiertas que los hombros: en la parte baja, los antebrazos quedan verticales.',
    'Junta los omóplatos y baja la barra a la altura del pecho medio (línea de los pezones).',
    'Codos a unos 45° del cuerpo, no abiertos en cruz.',
  ],
  press_banca_mancuernas: [
    'Pies firmes en el suelo y omóplatos juntos contra el banco.',
    'Mancuernas a la altura del pecho medio, codos a unos 45° del cuerpo.',
    'Sube juntando un poco las mancuernas arriba, sin chocarlas.',
  ],
  press_pecho_maquina: [
    'Ajusta el asiento para que las manijas queden a la altura del pecho medio, no del cuello.',
    'Espalda y cabeza apoyadas en el respaldo; pies firmes en el suelo.',
    'Toma las manijas con las muñecas rectas y los codos un poco por debajo de los hombros.',
  ],
  flexiones: [
    'Manos un poco más abiertas que los hombros, a la altura del pecho, dedos hacia adelante.',
    'Cuerpo en línea recta de la cabeza a los talones: aprieta glúteos y abdomen.',
    'Codos a unos 45° del cuerpo al bajar.',
  ],
  flexiones_inclinadas: [
    'Manos en el borde del banco, un poco más abiertas que los hombros.',
    'Cuanto más alto el apoyo, más fácil: baja la altura a medida que progreses.',
    'Cuerpo recto de la cabeza a los talones.',
  ],
  flexiones_pies_elevados: [
    'Pies sobre el banco y manos en el suelo, un poco más abiertas que los hombros.',
    'Mantén la cadera alineada: que no se hunda ni se levante.',
  ],
  flexiones_pliometricas: [
    'Misma posición que la flexión normal: manos algo más abiertas que los hombros.',
    'Aterriza con los codos un poco flexionados para amortiguar.',
  ],
  press_inclinado_mancuernas: [
    'Banco a 30°: más inclinado trabaja más el hombro que el pecho.',
    'Mancuernas a la altura de la parte alta del pecho, codos a unos 45°.',
    'Omóplatos juntos y pies firmes en el suelo.',
  ],
  press_inclinado_barra: [
    'Banco a 30°, ojos debajo de la barra.',
    'Manos un poco más abiertas que los hombros; baja la barra a la parte alta del pecho.',
  ],
  press_declinado_barra: [
    'Asegura bien los pies bajo los rodillos antes de recostarte.',
    'Manos un poco más abiertas que los hombros; baja la barra a la parte baja del pecho.',
    'Pide ayuda para sacar y dejar la barra.',
  ],
  press_declinado_mancuernas: [
    'Pies asegurados bajo los rodillos.',
    'Mancuernas a la altura de la parte baja del pecho, codos a unos 45°.',
  ],
  aperturas_declinadas: [
    'Pies asegurados bajo los rodillos.',
    'Codos ligeramente flexionados y fijos durante todo el movimiento.',
    'Abre hasta sentir estiramiento en el pecho, sin pasar la línea de los hombros.',
  ],
  aperturas_mancuernas: [
    'Mancuernas sobre el pecho, palmas mirándose y codos ligeramente flexionados.',
    'Abre en arco hasta la altura del pecho, sin bajar más allá de los hombros.',
  ],
  pec_deck: [
    'Ajusta el asiento para que las manijas o almohadillas queden a la altura del pecho.',
    'Espalda pegada al respaldo; codos un poco por debajo de los hombros.',
  ],
  cruce_poleas: [
    'Poleas en la posición alta; da un paso al frente con un pie adelantado.',
    'Inclina el tronco un poco hacia adelante y junta las manos frente a la cadera.',
    'Codos ligeramente flexionados y fijos.',
  ],
  press_pecho_polea_pie: [
    'Poleas a la altura del pecho; colócate de espaldas a la máquina con un pie adelante.',
    'Empuja al frente a la altura del pecho y vuelve sin perder la postura.',
  ],
  fondos_paralelas_pecho: [
    'Agarre al ancho de las barras, brazos estirados al empezar.',
    'Inclina el tronco hacia adelante y deja que los codos se abran un poco.',
    'Baja hasta que los hombros queden a la altura de los codos, no más.',
  ],
  fondos_paralelas_triceps: [
    'Tronco lo más vertical posible y codos pegados al cuerpo, apuntando atrás.',
    'Baja hasta que los codos formen unos 90°.',
  ],
  fondos_banco: [
    'Manos en el borde del banco, al ancho de los hombros, dedos hacia adelante.',
    'Espalda cerca del banco; con las rodillas flexionadas es más fácil, con piernas estiradas más difícil.',
    'Baja hasta que los codos formen unos 90°.',
  ],

  // ------------------------------------------------------------ Tríceps
  jalon_triceps_cuerda: [
    'Polea en la posición alta; pies al ancho de la cadera y tronco un poco inclinado.',
    'Codos pegados a los costados: no se mueven.',
    'Abajo, separa los extremos de la cuerda hacia los lados.',
  ],
  jalon_triceps_barra: [
    'Polea alta; manos al ancho de los hombros, palmas hacia abajo.',
    'Codos pegados a los costados y fijos.',
  ],
  extension_triceps_overhead: [
    'Polea en la posición baja o media; de espaldas a la máquina con un pie adelante.',
    'Codos apuntando al frente y cerca de la cabeza.',
  ],
  press_frances: [
    'Manos en la parte interna de la barra Z, al ancho de la cabeza.',
    'Brazos verticales y codos fijos apuntando al techo; baja la barra hacia la frente.',
  ],
  patada_triceps: [
    'Rodilla y mano del mismo lado apoyadas en el banco, espalda plana.',
    'Brazo de trabajo con el codo pegado al cuerpo y paralelo al suelo.',
  ],
  flexiones_diamante: [
    'Manos juntas debajo del pecho (o un poco más abiertas si molesta la muñeca).',
    'Codos pegados al cuerpo al bajar.',
  ],

  // ------------------------------------------------------------ Espalda
  dominadas: [
    'Agarre con palmas al frente, un poco más abierto que los hombros.',
    'Empieza colgado con brazos estirados y hombros activos (no encogidos).',
    'Sube llevando el pecho hacia la barra.',
  ],
  dominada_asistida: [
    'Pasa la banda por la barra y apoya en ella la rodilla o el pie.',
    'Banda más gruesa = más ayuda; cambia a una más delgada a medida que progreses.',
    'Agarre con palmas al frente, un poco más abierto que los hombros.',
  ],
  dominadas_supinas: [
    'Palmas hacia ti, manos al ancho de los hombros.',
    'Sube hasta que la barbilla pase la barra.',
  ],
  dominadas_lastradas: [
    'Mancuerna sujeta entre los pies o con cinturón de lastre.',
    'Agarre un poco más abierto que los hombros, palmas al frente.',
  ],
  dominada_negativa: [
    'Sube al banco y toma la barra con agarre un poco más abierto que los hombros.',
    'Empieza con la barbilla sobre la barra y baja lento (3 a 5 segundos).',
  ],
  dominada_escapular: [
    'Cuélgate con brazos estirados y agarre al ancho de los hombros.',
    'Solo baja y junta los omóplatos: los codos no se doblan.',
  ],
  jalon_pecho: [
    'Ajusta el rodillo para que los muslos queden bien sujetos.',
    'Agarre un poco más abierto que los hombros, palmas al frente.',
    'Inclina el tronco un poco atrás y lleva la barra a la parte alta del pecho, no detrás de la nuca.',
  ],
  jalon_cerrado: [
    'Usa el agarre en V o manos al ancho de los hombros.',
    'Muslos sujetos con el rodillo; lleva el agarre a la parte alta del pecho.',
  ],
  jalon_brazo_recto: [
    'Polea en la posición alta; da un paso atrás e inclina el tronco al frente.',
    'Brazos casi rectos, manos al ancho de los hombros; baja hasta los muslos.',
  ],
  remo_sentado: [
    'Ajusta el asiento para que las manijas queden a la altura del abdomen alto.',
    'Pecho apoyado en el respaldo si la máquina lo tiene; pies firmes en los apoyos.',
    'Lleva los codos atrás pegados al cuerpo y junta los omóplatos.',
  ],
  remo_mancuerna: [
    'Rodilla y mano del mismo lado en el banco; espalda plana, paralela al suelo.',
    'La mancuerna sube hacia la cadera, no hacia el hombro.',
  ],
  remo_barra: [
    'Pies al ancho de la cadera, rodillas flexionadas y tronco inclinado a unos 45°.',
    'Manos un poco más abiertas que los hombros; lleva la barra al ombligo.',
  ],
  remo_invertido: [
    'Barra del rack a la altura de la cintura: más alta es más fácil.',
    'Manos un poco más abiertas que los hombros; cuerpo recto y talones en el suelo.',
    'Lleva el pecho a la barra.',
  ],
  face_pull: [
    'Polea a la altura de los ojos o un poco más arriba, con la cuerda.',
    'Tira hacia la cara separando las manos; los codos quedan a la altura de los hombros.',
  ],
  pajaro_mancuernas: [
    'Sentado en el borde del banco o de pie, con el tronco inclinado casi paralelo al suelo.',
    'Codos ligeramente flexionados; abre los brazos hasta la altura de los hombros.',
  ],
  pec_deck_invertido: [
    'Siéntate de frente al respaldo, con el pecho apoyado.',
    'Manijas a la altura de los hombros; abre llevando los codos hacia atrás.',
  ],

  // ------------------------------------------------------------ Hombro
  press_hombro_mancuernas: [
    'Banco con el respaldo casi vertical (80-90°) y espalda apoyada.',
    'Mancuernas a la altura de las orejas, codos un poco por delante del cuerpo.',
  ],
  press_hombro_maquina: [
    'Ajusta el asiento para que las manijas queden a la altura de los hombros.',
    'Espalda apoyada en el respaldo; no arquees la zona lumbar al empujar.',
  ],
  press_militar: [
    'Barra a la altura de la clavícula en el rack; manos un poco más abiertas que los hombros.',
    'Pies al ancho de la cadera; aprieta glúteos y abdomen.',
    'Al subir, mueve un poco la cabeza atrás para que pase la barra y luego vuelve al centro.',
  ],
  press_arnold: [
    'Banco casi vertical; empieza con las palmas hacia ti a la altura del mentón.',
    'Gira las palmas hacia el frente mientras subes.',
  ],
  press_hombro_polea: [
    'Poleas en la posición baja; siéntate o párate entre ellas.',
    'Manos a la altura de los hombros al empezar.',
  ],
  elevaciones_laterales: [
    'De pie, pies al ancho de la cadera y codos ligeramente flexionados.',
    'Sube hasta la altura de los hombros, no más arriba.',
    'Inclina el tronco un poco al frente y lleva los codos ligeramente adelante.',
  ],
  elevaciones_laterales_polea: [
    'Polea en la posición más baja; párate de lado a la máquina.',
    'Toma la manija con la mano más lejana y sube hasta la altura del hombro.',
  ],
  remo_al_menton: [
    'Manos al ancho de los hombros (no muy juntas) para cuidar el hombro.',
    'Sube los codos solo hasta la altura de los hombros.',
  ],

  // ------------------------------------------------------------ Bíceps
  curl_mancuernas: [
    'De pie, codos pegados a los costados y fijos.',
    'Palmas al frente; gira un poco la muñeca hacia afuera al subir.',
  ],
  curl_martillo: [
    'Palmas mirándose durante todo el movimiento.',
    'Codos pegados a los costados.',
  ],
  curl_barra_z: [
    'Toma la barra Z en la parte curva, manos al ancho de los hombros.',
    'Codos pegados al cuerpo; no balancees el tronco.',
  ],
  curl_polea: [
    'Polea en la posición más baja; un paso atrás de la máquina.',
    'Manos al ancho de los hombros, codos fijos a los costados.',
  ],
  curl_inclinado: [
    'Banco a 45-60°, espalda y cabeza apoyadas.',
    'Brazos colgando verticales detrás del cuerpo al empezar.',
  ],
  curl_concentrado: [
    'Sentado, apoya la parte de atrás del brazo en el interior del muslo.',
    'El codo no se despega de la pierna.',
  ],

  // ------------------------------------------------------------ Piernas
  sentadilla_barra: [
    'Barra sobre la parte alta de la espalda (trapecios), no sobre el cuello.',
    'Pies al ancho de los hombros o un poco más, puntas ligeramente hacia afuera.',
    'Las rodillas siguen la dirección de las puntas de los pies.',
    'En el rack, ajusta los soportes a la altura del pecho medio.',
  ],
  sentadilla_frontal: [
    'Barra apoyada sobre la parte delantera de los hombros, codos altos al frente.',
    'Pies al ancho de los hombros, puntas un poco hacia afuera; tronco lo más vertical posible.',
  ],
  sentadilla_goblet: [
    'Sostén la mancuerna vertical contra el pecho, con los codos hacia abajo.',
    'Pies un poco más abiertos que los hombros, puntas ligeramente afuera.',
    'Baja entre las piernas, con el pecho erguido.',
  ],
  prensa: [
    'Espalda y cadera bien apoyadas en el respaldo durante todo el ejercicio; la zona lumbar no se despega.',
    'Posición base: pies en el centro de la plataforma, al ancho de los hombros, puntas ligeramente hacia afuera. Trabaja toda la pierna.',
    'Pies más arriba en la plataforma: más glúteo y parte de atrás del muslo, menos carga en la rodilla.',
    'Pies más abajo: más cuádriceps, pero más exigente para la rodilla; evítalo si tienes molestias.',
    'Pies más abiertos y puntas afuera: más glúteo y aductores (parte interna del muslo).',
    'Baja hasta unos 90° de rodilla y no bloquees las rodillas al estirar; las rodillas siguen la dirección de las puntas.',
  ],
  sentadilla_peso_corporal: [
    'Pies al ancho de los hombros, puntas ligeramente hacia afuera.',
    'Brazos al frente para equilibrarte; rodillas en la dirección de las puntas.',
  ],
  sentadilla_salto: [
    'Pies al ancho de los hombros.',
    'Aterriza suave sobre la parte delantera del pie y baja directo a la siguiente sentadilla.',
  ],
  sentadilla_banco_ritmo: [
    'Banco detrás de ti; pies al ancho de los hombros, a un paso del banco.',
    'Baja hasta rozar el banco con los glúteos y sube sin dejarte caer.',
  ],
  peso_muerto_rumano: [
    'Pies al ancho de la cadera; manos al ancho de los hombros por fuera de las piernas.',
    'Rodillas ligeramente flexionadas y fijas; la barra baja pegada a los muslos.',
    'Baja hasta media canilla o hasta donde tu espalda siga recta.',
  ],
  peso_muerto_rumano_mancuernas: [
    'Pies al ancho de la cadera, mancuernas frente a los muslos.',
    'Lleva la cadera atrás con rodillas ligeramente flexionadas; espalda recta.',
  ],
  peso_muerto: [
    'Pies al ancho de la cadera, con la barra sobre la mitad del pie.',
    'Manos justo por fuera de las piernas; canillas cerca de la barra.',
    'Espalda recta y pecho arriba antes de levantar.',
  ],
  buenos_dias: [
    'Barra sobre la parte alta de la espalda, pies al ancho de la cadera.',
    'Rodillas ligeramente flexionadas; lleva la cadera atrás con la espalda recta.',
  ],
  hip_thrust_maquina: [
    'Ajusta el respaldo para que el borde quede justo debajo de los omóplatos.',
    'Almohadilla o cinturón sobre la cadera (no sobre el abdomen).',
    'Pies al ancho de la cadera; arriba, las rodillas forman 90° y las canillas quedan verticales.',
    'Mirada al frente y mentón un poco hacia el pecho.',
  ],
  hip_thrust_barra: [
    'Espalda alta apoyada en el borde del banco, justo debajo de los omóplatos.',
    'Barra sobre la cadera con una almohadilla.',
    'Pies al ancho de la cadera; arriba, rodillas a 90° y canillas verticales.',
  ],
  puente_gluteo: [
    'Acostado boca arriba, pies apoyados al ancho de la cadera y cerca de los glúteos.',
    'Brazos al costado; empuja con los talones.',
  ],
  puente_gluteo_unilateral: [
    'Un pie apoyado cerca del glúteo y la otra pierna estirada o recogida.',
    'Empuja con el talón apoyado; la cadera sube nivelada, sin girar.',
  ],
  patada_gluteo_polea: [
    'Polea en la posición más baja, con la tobillera en el pie de trabajo.',
    'Frente a la máquina, sujétate y lleva la pierna atrás sin arquear la espalda.',
  ],
  abductores_maquina: [
    'Espalda apoyada; almohadillas en la parte exterior de las rodillas.',
    'Ajusta la apertura inicial para que sea cómoda, sin tirón.',
  ],
  abduccion_polea: [
    'Polea en la posición más baja, tobillera en el pie más lejano a la máquina.',
    'Párate de lado y lleva la pierna hacia afuera sin inclinar el tronco.',
  ],
  zancadas_mancuernas: [
    'Paso largo: al bajar, ambas rodillas forman unos 90°.',
    'Pies separados al ancho de la cadera (como sobre rieles, no en una sola línea).',
    'La rodilla de adelante queda sobre el tobillo.',
  ],
  zancadas_caminando: [
    'Pasos largos con los pies al ancho de la cadera.',
    'Tronco erguido; la rodilla de atrás baja cerca del suelo sin golpearlo.',
  ],
  sentadilla_bulgara: [
    'Empeine del pie de atrás apoyado sobre el banco.',
    'Pie de adelante a un paso largo del banco: al bajar, la rodilla queda sobre el tobillo.',
    'Tronco un poco inclinado al frente para más glúteo; más vertical para más cuádriceps.',
  ],
  step_up: [
    'Banco a la altura de la rodilla o un poco menos.',
    'Apoya todo el pie en el banco y empuja con el talón de esa pierna.',
  ],
  step_up_rodilla: [
    'Banco bajo, a la altura de media canilla o de la rodilla.',
    'Apoya el pie completo y sube elevando la otra rodilla al frente.',
  ],
  zancada_atras_barra: [
    'Barra sobre la parte alta de la espalda; pies al ancho de la cadera.',
    'Da un paso largo atrás hasta que ambas rodillas formen unos 90°.',
  ],
  extension_cuadriceps: [
    'Ajusta el respaldo para que la rodilla quede alineada con el eje de giro de la máquina.',
    'Rodillo sobre la parte baja de la canilla, justo encima del tobillo.',
    'Sujétate de las manijas y no despegues la cadera del asiento.',
  ],
  curl_femoral: [
    'Rodilla alineada con el eje de giro de la máquina.',
    'Rodillo justo encima del talón (en el tendón de Aquiles), no en la pantorrilla.',
    'La cadera queda pegada al asiento o al banco durante todo el movimiento.',
  ],
  curl_femoral_unilateral: [
    'Rodilla alineada con el eje de giro y rodillo justo encima del talón.',
    'Cadera pegada al asiento; trabaja una pierna a la vez.',
  ],
  gemelos_pie: [
    'Apoya la parte delantera de los pies en un escalón o disco, talones en el aire.',
    'Pies al ancho de la cadera, puntas al frente; sujétate para mantener el equilibrio.',
  ],
  gemelos_prensa: [
    'Solo la parte delantera de los pies en el borde inferior de la plataforma.',
    'Piernas casi estiradas (sin bloquear rodillas); empuja con las puntas.',
    'No quites los seguros de la prensa durante este ejercicio.',
  ],
  gemelos_maquina: [
    'Hombros bajo las almohadillas y la parte delantera de los pies en el escalón.',
    'Puntas al frente; baja el talón hasta sentir estiramiento.',
  ],

  // ------------------------------------------------------------ Lumbar / core
  hiperextension_silla_romana: [
    'Ajusta el apoyo para que el borde quede en la parte alta de los muslos (bajo la cadera), no en el abdomen.',
    'Talones firmes bajo los rodillos; manos cruzadas sobre el pecho o detrás de las orejas.',
    'Sube solo hasta que el cuerpo quede en línea recta, sin arquear de más.',
  ],
  hiperextension_lastrada: [
    'Apoyo en la parte alta de los muslos, talones bajo los rodillos.',
    'Sujeta el disco o la mancuerna contra el pecho.',
  ],
  superman: [
    'Boca abajo sobre la colchoneta, brazos estirados al frente.',
    'Mirada al suelo (cuello alineado); eleva brazos y piernas un poco a la vez.',
  ],
  plancha: [
    'Codos debajo de los hombros y antebrazos paralelos.',
    'Pies al ancho de la cadera; cuerpo recto de la cabeza a los talones.',
  ],
  plancha_lateral: [
    'Codo debajo del hombro y pies uno sobre otro (o escalonados para más estabilidad).',
    'Cadera arriba, alineada con hombros y tobillos.',
  ],
  dead_bug: [
    'Boca arriba, brazos estirados hacia el techo y rodillas a 90° sobre la cadera.',
    'Zona lumbar pegada a la colchoneta durante todo el ejercicio.',
  ],
  rueda_abdominal: [
    'Empieza de rodillas sobre la colchoneta, con la rueda debajo de los hombros.',
    'Avanza solo hasta donde puedas mantener la espalda sin hundirse.',
  ],
  crunch_polea: [
    'Polea alta con cuerda; arrodíllate a un paso de la máquina.',
    'Manos con la cuerda a los lados de la cabeza; la cadera no se mueve.',
  ],
  crunch: [
    'Boca arriba, rodillas flexionadas y pies apoyados.',
    'Manos al lado de las orejas sin tirar del cuello; sube los hombros del suelo.',
  ],
  crunch_inverso: [
    'Boca arriba, manos al costado o sujetando un apoyo detrás de la cabeza.',
    'Rodillas a 90°; lleva las rodillas al pecho despegando la cadera.',
  ],
  crunch_declinado: [
    'Pies bien asegurados bajo los rodillos del banco.',
    'Empieza con poca inclinación y auméntala a medida que progreses.',
  ],
  elevacion_rodillas_paralelas: [
    'Antebrazos apoyados o brazos estirados en las paralelas, hombros activos.',
    'Espalda pegada al respaldo si lo hay; sube las rodillas sin balancearte.',
  ],
  elevacion_piernas_colgado: [
    'Agarre al ancho de los hombros, hombros activos (no colgado "suelto").',
    'Sube las piernas sin balanceo; con rodillas flexionadas es más fácil.',
  ],
  pallof: [
    'Polea a la altura del pecho; párate de lado a la máquina, a un paso.',
    'Pies al ancho de los hombros; estira los brazos al frente sin dejar que el tronco gire.',
  ],
  lenador_polea: [
    'Polea en la posición alta; de lado a la máquina, pies más abiertos que los hombros.',
    'Gira desde la cadera y lleva las manos en diagonal hacia la rodilla contraria.',
  ],
  elevacion_polea_diagonal: [
    'Polea en la posición baja; de lado a la máquina.',
    'Lleva las manos en diagonal desde la cadera hasta arriba del hombro contrario.',
  ],
  giros_rusos: [
    'Sentado, rodillas flexionadas y tronco inclinado atrás con la espalda recta.',
    'Talones en el suelo para hacerlo más fácil; elevados para más dificultad.',
  ],

  // ------------------------------------------------------------ Funcional / cardio
  mountain_climbers: [
    'Manos debajo de los hombros, cuerpo recto como en plancha.',
    'Lleva las rodillas al pecho alternando, sin levantar la cadera.',
  ],
  burpees: [
    'Manos al ancho de los hombros al apoyarte en el suelo.',
    'Si necesitas, da pasos hacia atrás en lugar de saltar.',
  ],
  thruster_mancuernas: [
    'Mancuernas sobre los hombros, codos al frente.',
    'Pies al ancho de los hombros; sube de la sentadilla empujando las mancuernas arriba.',
  ],
  caminata_granjero: [
    'Mancuernas a los costados, hombros atrás y abajo.',
    'Pasos cortos y firmes, mirada al frente.',
  ],
  swing_kettlebell: [
    'Pies un poco más abiertos que los hombros, la kettlebell un paso adelante.',
    'El impulso sale de la cadera; los brazos solo guían hasta la altura del pecho.',
  ],
  slam_balon: [
    'Pies al ancho de los hombros; sube el balón por encima de la cabeza.',
    'Lánzalo al suelo frente a ti, flexionando cadera y rodillas.',
  ],
  salto_cajon: [
    'Párate a un paso corto del cajón, pies al ancho de la cadera.',
    'Aterriza con todo el pie sobre el cajón y baja caminando, no saltando.',
  ],
  saltar_cuerda: [
    'Cuerda a la medida: pisándola, las manijas llegan a las axilas.',
    'Codos cerca del cuerpo; gira la cuerda con las muñecas.',
  ],
  jumping_jacks: [
    'Aterriza suave sobre la parte delantera del pie.',
    'Para bajo impacto, abre una pierna a la vez en lugar de saltar.',
  ],
  caminadora_inclinada: [
    'Inclinación entre 6 y 12 %; sujétate solo para equilibrarte, no para colgarte.',
    'Pasos completos y postura erguida.',
  ],
  intervalos_caminadora: [
    'Engancha la llave de seguridad a tu ropa.',
    'En los cambios de velocidad, sujétate de las barandas.',
  ],
  bicicleta: [
    'Altura del asiento: con el pedal abajo, la rodilla queda casi estirada (ligeramente flexionada).',
    'Manubrio a una altura cómoda, sin cargar peso en las manos.',
  ],
  intervalos_bicicleta: [
    'Asiento a la altura de la cadera estando de pie junto a la bici.',
    'Rodilla casi estirada con el pedal abajo.',
  ],
  escaladora: [
    'Pies completos sobre los escalones; no te apoyes solo en las puntas.',
    'Postura erguida: sujétate de las barandas solo para equilibrarte, sin cargar el peso en los brazos.',
  ],
  eliptica: [
    'Pies completos sobre los pedales; empuja con los talones.',
    'Espalda erguida y manos en las manijas móviles.',
  ],
  remo_cardio: [
    'Ajusta las correas sobre la parte ancha del pie.',
    'Orden: empuja con las piernas, inclina el tronco y luego tira con los brazos hasta el abdomen.',
  ],
}

// Rutinas del sistema anterior: se reconocen por el nombre
const REGLAS_POR_NOMBRE = [
  [/gemelos? en prensa|pantorrillas? en prensa/i, 'gemelos_prensa'],
  [/prensa/i, 'prensa'],
  [/hip thrust.*m[aá]quina|m[aá]quina.*hip thrust/i, 'hip_thrust_maquina'],
  [/hip thrust/i, 'hip_thrust_barra'],
  [/puente de gl[uú]teo.*(una|unilateral)/i, 'puente_gluteo_unilateral'],
  [/puente de gl[uú]teo/i, 'puente_gluteo'],
  [/sentadilla b[uú]lgara/i, 'sentadilla_bulgara'],
  [/sentadilla goblet/i, 'sentadilla_goblet'],
  [/sentadilla frontal/i, 'sentadilla_frontal'],
  [/sentadilla.*(barra|smith)/i, 'sentadilla_barra'],
  [/sentadilla.*salto/i, 'sentadilla_salto'],
  [/sentadilla al banco|sentadilla a (la )?silla/i, 'sentadilla_banco_ritmo'],
  [/sentadilla/i, 'sentadilla_peso_corporal'],
  [/extensi[oó]n de (cu[aá]driceps|piernas)/i, 'extension_cuadriceps'],
  [/curl femoral.*(una|unilateral)/i, 'curl_femoral_unilateral'],
  [/curl femoral|curl de (piernas|isquios)/i, 'curl_femoral'],
  [/peso muerto rumano.*mancuerna/i, 'peso_muerto_rumano_mancuernas'],
  [/peso muerto rumano/i, 'peso_muerto_rumano'],
  [/peso muerto/i, 'peso_muerto'],
  [/buenos d[ií]as/i, 'buenos_dias'],
  [/zancada.*atr[aá]s/i, 'zancada_atras_barra'],
  [/zancadas? caminando/i, 'zancadas_caminando'],
  [/zancada|estocada/i, 'zancadas_mancuernas'],
  [/subida al banco.*rodilla/i, 'step_up_rodilla'],
  [/subidas? al banco|step.?up/i, 'step_up'],
  [/abductor/i, 'abductores_maquina'],
  [/abducci[oó]n.*polea/i, 'abduccion_polea'],
  [/patada de gl[uú]teo.*polea/i, 'patada_gluteo_polea'],
  [/(talones|gemelos|pantorrilla).*m[aá]quina/i, 'gemelos_maquina'],
  [/talones|gemelos|pantorrilla/i, 'gemelos_pie'],
  [/press (de )?banca.*mancuerna/i, 'press_banca_mancuernas'],
  [/press (de )?banca/i, 'press_banca_barra'],
  [/press inclinado.*mancuerna/i, 'press_inclinado_mancuernas'],
  [/press inclinado/i, 'press_inclinado_barra'],
  [/press declinado.*mancuerna/i, 'press_declinado_mancuernas'],
  [/press declinado/i, 'press_declinado_barra'],
  [/press (de )?pecho.*polea/i, 'press_pecho_polea_pie'],
  [/press (de )?pecho/i, 'press_pecho_maquina'],
  [/pec ?deck invertido|deltoides posterior en m[aá]quina/i, 'pec_deck_invertido'],
  [/pec ?deck|contractora/i, 'pec_deck'],
  [/aperturas?.*declinad/i, 'aperturas_declinadas'],
  [/aperturas?/i, 'aperturas_mancuernas'],
  [/cruce de poleas|crossover/i, 'cruce_poleas'],
  [/fondos.*banco/i, 'fondos_banco'],
  [/fondos.*tr[ií]ceps/i, 'fondos_paralelas_triceps'],
  [/fondos/i, 'fondos_paralelas_pecho'],
  [/flexiones.*pliom/i, 'flexiones_pliometricas'],
  [/flexiones.*(inclinad|banco)/i, 'flexiones_inclinadas'],
  [/flexiones.*pies elevados/i, 'flexiones_pies_elevados'],
  [/flexiones.*(cerrad|diamante)/i, 'flexiones_diamante'],
  [/flexiones/i, 'flexiones'],
  [/tr[ií]ceps.*cuerda/i, 'jalon_triceps_cuerda'],
  [/tr[ií]ceps.*(sobre la cabeza|overhead|nuca)/i, 'extension_triceps_overhead'],
  [/tr[ií]ceps.*polea|jal[oó]n de tr[ií]ceps/i, 'jalon_triceps_barra'],
  [/press franc[eé]s/i, 'press_frances'],
  [/patada de tr[ií]ceps/i, 'patada_triceps'],
  [/dominadas?.*(asistid|banda)/i, 'dominada_asistida'],
  [/dominadas? negativ/i, 'dominada_negativa'],
  [/dominadas? lastrad/i, 'dominadas_lastradas'],
  [/dominadas? escapular/i, 'dominada_escapular'],
  [/dominadas? supin|chin.?up/i, 'dominadas_supinas'],
  [/dominadas?/i, 'dominadas'],
  [/jal[oó]n.*cerrad|jal[oó]n.*agarre en v/i, 'jalon_cerrado'],
  [/pullover|brazos rectos/i, 'jalon_brazo_recto'],
  [/jal[oó]n/i, 'jalon_pecho'],
  [/remo.*(erg[oó]m|m[aá]quina de remo|cardio)/i, 'remo_cardio'],
  [/remo invertido/i, 'remo_invertido'],
  [/remo al ment[oó]n/i, 'remo_al_menton'],
  [/remo.*mancuerna/i, 'remo_mancuerna'],
  [/remo.*barra/i, 'remo_barra'],
  [/remo/i, 'remo_sentado'],
  [/face ?pull/i, 'face_pull'],
  [/p[aá]jaros?/i, 'pajaro_mancuernas'],
  [/press arnold/i, 'press_arnold'],
  [/press militar/i, 'press_militar'],
  [/press (de )?hombros?.*m[aá]quina/i, 'press_hombro_maquina'],
  [/press (de )?hombros?.*polea/i, 'press_hombro_polea'],
  [/press (de )?hombros?/i, 'press_hombro_mancuernas'],
  [/elevaci[oó]n(es)? lateral(es)?.*polea/i, 'elevaciones_laterales_polea'],
  [/elevaci[oó]n(es)? lateral(es)?/i, 'elevaciones_laterales'],
  [/curl martillo/i, 'curl_martillo'],
  [/curl.*barra/i, 'curl_barra_z'],
  [/curl.*polea/i, 'curl_polea'],
  [/curl inclinado/i, 'curl_inclinado'],
  [/curl concentrado/i, 'curl_concentrado'],
  [/curl/i, 'curl_mancuernas'],
  [/hiperextensi.*lastrad/i, 'hiperextension_lastrada'],
  [/hiperextensi|silla romana|extensi[oó]n lumbar/i, 'hiperextension_silla_romana'],
  [/superman/i, 'superman'],
  [/plancha lateral/i, 'plancha_lateral'],
  [/plancha/i, 'plancha'],
  [/dead ?bug/i, 'dead_bug'],
  [/rueda abdominal/i, 'rueda_abdominal'],
  [/crunch.*polea/i, 'crunch_polea'],
  [/crunch inverso/i, 'crunch_inverso'],
  [/crunch.*declinad|abdominales? declinad/i, 'crunch_declinado'],
  [/crunch|abdominal/i, 'crunch'],
  [/elevaci[oó]n de (rodillas|piernas).*paralelas/i, 'elevacion_rodillas_paralelas'],
  [/elevaci[oó]n de (rodillas|piernas).*colgad/i, 'elevacion_piernas_colgado'],
  [/pallof/i, 'pallof'],
  [/le[nñ]ador/i, 'lenador_polea'],
  [/elevaci[oó]n diagonal/i, 'elevacion_polea_diagonal'],
  [/giros? rusos?|russian/i, 'giros_rusos'],
  [/escaladores|mountain/i, 'mountain_climbers'],
  [/burpee/i, 'burpees'],
  [/thruster/i, 'thruster_mancuernas'],
  [/granjero/i, 'caminata_granjero'],
  [/kettlebell|swing/i, 'swing_kettlebell'],
  [/bal[oó]n medicinal|slam/i, 'slam_balon'],
  [/caj[oó]n/i, 'salto_cajon'],
  [/cuerda/i, 'saltar_cuerda'],
  [/jumping/i, 'jumping_jacks'],
  [/intervalos.*(caminadora|cinta)/i, 'intervalos_caminadora'],
  [/caminadora|cinta|trotadora/i, 'caminadora_inclinada'],
  [/intervalos.*bicicleta/i, 'intervalos_bicicleta'],
  [/bicicleta|spinning/i, 'bicicleta'],
  [/escaladora|stair/i, 'escaladora'],
  [/el[ií]ptica/i, 'eliptica'],
]

/** Indicaciones de colocación de un ejercicio (lista vacía si no aplica). */
export function ajustesDeEjercicio(ejercicio) {
  const codigo = String(ejercicio?.codigo || '').replace(/^v4_/, '')
  if (AJUSTES[codigo]) return AJUSTES[codigo]

  const nombre = String(
    ejercicio?.nombre_realizado ||
    ejercicio?.nombre ||
    ejercicio?.nombre_programado ||
    ''
  )
  if (!nombre) return []

  for (const [regla, destino] of REGLAS_POR_NOMBRE) {
    if (regla.test(nombre)) return AJUSTES[destino] || []
  }
  return []
}

export { AJUSTES }

// ---------------------------------------------------------------------
// Diagramas (components/DiagramaColocacion.js) por ejercicio
// ---------------------------------------------------------------------
const AG = (valor) => ({ tipo: 'agarre', valor })
const BANCO = (grados) => ({ tipo: 'banco', grados })
const POLEA = (altura) => ({ tipo: 'polea', altura })
const PIES = (ancho) => ({ tipo: 'postura', ancho })
const MAN = (nivel) => ({ tipo: 'manijas', nivel })
const LINEA = { tipo: 'linea' }
const CODOS = { tipo: 'codos' }

const GRAFICOS = {
  press_banca_barra: [AG('abierto'), CODOS],
  press_banca_mancuernas: [CODOS],
  press_pecho_maquina: [MAN('pecho'), CODOS],
  flexiones: [LINEA, CODOS],
  flexiones_inclinadas: [LINEA],
  flexiones_pies_elevados: [LINEA],
  flexiones_pliometricas: [LINEA],
  flexiones_diamante: [LINEA],
  press_inclinado_mancuernas: [BANCO(30), CODOS],
  press_inclinado_barra: [BANCO(30), AG('abierto')],
  press_declinado_barra: [BANCO(-15), AG('abierto')],
  press_declinado_mancuernas: [BANCO(-15)],
  aperturas_declinadas: [BANCO(-15)],
  pec_deck: [MAN('pecho')],
  cruce_poleas: [POLEA('alta')],
  press_pecho_polea_pie: [POLEA('pecho')],
  jalon_triceps_cuerda: [POLEA('alta')],
  jalon_triceps_barra: [POLEA('alta'), AG('hombros')],
  extension_triceps_overhead: [POLEA('baja')],
  dominadas: [AG('abierto')],
  dominadas_supinas: [AG('hombros')],
  dominadas_lastradas: [AG('abierto')],
  dominada_negativa: [AG('abierto')],
  dominada_escapular: [AG('hombros')],
  dominada_asistida: [AG('abierto')],
  jalon_pecho: [AG('abierto')],
  jalon_cerrado: [AG('cerrado')],
  jalon_brazo_recto: [POLEA('alta'), AG('hombros')],
  remo_sentado: [MAN('abdomen')],
  remo_barra: [AG('abierto'), PIES('cadera')],
  remo_invertido: [LINEA, AG('abierto')],
  face_pull: [POLEA('ojos')],
  pec_deck_invertido: [MAN('hombros')],
  press_hombro_mancuernas: [BANCO(85)],
  press_hombro_maquina: [MAN('hombros')],
  press_militar: [AG('abierto'), PIES('cadera')],
  press_arnold: [BANCO(85)],
  press_hombro_polea: [POLEA('baja')],
  elevaciones_laterales_polea: [POLEA('baja')],
  remo_al_menton: [AG('hombros')],
  curl_barra_z: [AG('hombros')],
  curl_polea: [POLEA('baja'), AG('hombros')],
  curl_inclinado: [BANCO(45)],
  sentadilla_barra: [PIES('hombros')],
  sentadilla_frontal: [PIES('hombros')],
  sentadilla_goblet: [PIES('amplio')],
  sentadilla_peso_corporal: [PIES('hombros')],
  sentadilla_salto: [PIES('hombros')],
  sentadilla_banco_ritmo: [PIES('hombros')],
  prensa: [{ tipo: 'prensa' }, { tipo: 'prensa_abierta' }],
  peso_muerto_rumano: [PIES('cadera'), AG('hombros')],
  peso_muerto_rumano_mancuernas: [PIES('cadera')],
  peso_muerto: [PIES('cadera'), AG('hombros')],
  buenos_dias: [PIES('cadera')],
  hip_thrust_maquina: [PIES('cadera')],
  hip_thrust_barra: [PIES('cadera')],
  puente_gluteo: [PIES('cadera')],
  patada_gluteo_polea: [POLEA('baja')],
  abduccion_polea: [POLEA('baja')],
  extension_cuadriceps: [{ tipo: 'eje', rodillo: 'tobillo' }],
  curl_femoral: [{ tipo: 'eje', rodillo: 'talon' }],
  curl_femoral_unilateral: [{ tipo: 'eje', rodillo: 'talon' }],
  plancha: [{ tipo: 'linea', apoyo: 'antebrazos' }],
  mountain_climbers: [LINEA],
  crunch_polea: [POLEA('alta')],
  pallof: [POLEA('pecho')],
  lenador_polea: [POLEA('alta')],
  elevacion_polea_diagonal: [POLEA('baja')],
  thruster_mancuernas: [PIES('hombros')],
  swing_kettlebell: [PIES('amplio')],
  bicicleta: [{ tipo: 'bici' }],
  intervalos_bicicleta: [{ tipo: 'bici' }],
}

function codigoDe(ejercicio) {
  const codigo = String(ejercicio?.codigo || '').replace(/^v4_/, '')
  if (AJUSTES[codigo]) return codigo
  const nombre = String(ejercicio?.nombre_realizado || ejercicio?.nombre || ejercicio?.nombre_programado || '')
  for (const [regla, destino] of REGLAS_POR_NOMBRE) {
    if (regla.test(nombre)) return destino
  }
  return null
}

/** Diagramas de colocación de un ejercicio (lista vacía si no hay). */
export function graficosDeEjercicio(ejercicio) {
  return GRAFICOS[codigoDe(ejercicio)] || []
}

export { GRAFICOS }
