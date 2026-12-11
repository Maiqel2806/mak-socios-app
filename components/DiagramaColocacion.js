'use client'

/**
 * Diagramas de colocación (estilo placa de instrucciones de máquina):
 * lo recomendado en cian, las alternativas en gris fino.
 * Cada diagrama es un SVG 200×130 que hereda el color del texto.
 */

const C = '#02AFBB' // recomendado
const T = 'currentColor'

function Marco({ titulo, children, pie }) {
  return (
    <figure className="w-[248px] shrink-0 snap-start rounded-xl border border-zinc-200 bg-white p-2.5 text-zinc-700 dark:border-white/10 dark:bg-zinc-900 dark:text-zinc-200">
      <figcaption className="px-0.5 text-[13px] font-black text-zinc-900 dark:text-white">{titulo}</figcaption>
      <svg viewBox="0 0 200 130" className="mt-1 block h-auto w-full" role="img" aria-label={`${titulo}. ${pie || ''}`}>
        {children}
      </svg>
      {pie && <p className="mt-1 px-0.5 text-[13px] leading-5 text-zinc-600 dark:text-zinc-300">{pie}</p>}
    </figure>
  )
}

const txt = { fill: T, fontSize: 10, fontFamily: 'inherit' }
const txtC = { fill: C, fontSize: 10, fontWeight: 800, fontFamily: 'inherit' }

function Pie({ x, y, rot = 0, color = C, escala = 1 }) {
  // Huella vista desde arriba (punta hacia arriba)
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${escala})`}>
      <path d="M0 -15 C6 -15 7 -8 6 -2 C5 4 5 10 3 14 C1 17 -3 17 -4 14 C-6 9 -6 3 -6 -3 C-7 -10 -5 -15 0 -15 Z" fill={color} />
    </g>
  )
}

// ---------------------------------------------------------------- Prensa
function Prensa() {
  const bandas = [
    { y: 14, titulo: 'Alto', detalle: 'glúteo y femoral', activo: false },
    { y: 50, titulo: 'Centro', detalle: 'toda la pierna', activo: true },
    { y: 86, titulo: 'Bajo', detalle: 'cuádriceps (rodilla)', activo: false },
  ]
  return (
    <Marco titulo="Pies en la plataforma" pie="Empieza en el centro. Más arriba: más glúteo. Más abajo: más cuádriceps (cuida la rodilla).">
      <rect x="8" y="10" width="96" height="112" rx="8" fill="none" stroke={T} strokeOpacity=".5" strokeWidth="2" />
      {bandas.map((b) => (
        <g key={b.titulo}>
          <rect x="12" y={b.y} width="88" height="32" rx="5" fill={b.activo ? C : T} fillOpacity={b.activo ? 0.16 : 0.05} stroke={b.activo ? C : 'none'} strokeWidth="1.5" />
          <text x="112" y={b.y + 14} style={b.activo ? txtC : { ...txt, fontWeight: 700 }}>{b.titulo}</text>
          <text x="112" y={b.y + 26} style={{ ...txt, fontSize: 9, opacity: 0.75 }}>{b.detalle}</text>
        </g>
      ))}
      {/* pies al ancho de hombros, puntas un poco afuera */}
      <Pie x={40} y={66} rot={-10} />
      <Pie x={72} y={66} rot={10} />
    </Marco>
  )
}

function PrensaAbierta() {
  return (
    <Marco titulo="Variante: pies abiertos" pie="Más separados y con puntas afuera: trabaja más glúteo y parte interna del muslo.">
      <rect x="8" y="10" width="96" height="112" rx="8" fill="none" stroke={T} strokeOpacity=".5" strokeWidth="2" />
      <Pie x={26} y={64} rot={-28} />
      <Pie x={86} y={64} rot={28} />
      <Pie x={44} y={64} rot={-8} color={T} escala={0.85} />
      <Pie x={68} y={64} rot={8} color={T} escala={0.85} />
      <g opacity=".25"><rect x="36" y="48" width="40" height="34" rx="4" fill="none" stroke={T} /></g>
      <text x="112" y="58" style={txtC}>Abierto</text>
      <text x="112" y="70" style={{ ...txt, fontSize: 9, opacity: 0.75 }}>glúteo y aductores</text>
      <text x="112" y="92" style={{ ...txt, fontWeight: 700, opacity: 0.6 }}>En gris:</text>
      <text x="112" y="104" style={{ ...txt, fontSize: 9, opacity: 0.6 }}>posición base</text>
    </Marco>
  )
}

// ---------------------------------------------------------------- Agarre
const AGARRES = {
  cerrado: { mano: 18, texto: 'Manos juntas o en V', pie: 'Agarre cerrado: manos más juntas que los hombros.' },
  hombros: { mano: 34, texto: 'Al ancho de los hombros', pie: 'Manos justo al ancho de los hombros.' },
  abierto: { mano: 46, texto: 'Un poco más que los hombros', pie: 'Manos un poco más abiertas que los hombros.' },
}

function Agarre({ valor = 'abierto' }) {
  const a = AGARRES[valor] || AGARRES.abierto
  const cx = 100
  return (
    <Marco titulo="Apertura de las manos" pie={a.pie}>
      {/* barra */}
      <line x1="14" y1="26" x2="186" y2="26" stroke={T} strokeOpacity=".55" strokeWidth="5" strokeLinecap="round" />
      {/* cuerpo de frente */}
      <circle cx={cx} cy="58" r="10" fill="none" stroke={T} strokeOpacity=".6" strokeWidth="2" />
      <path d={`M${cx - 34} 80 Q${cx} 72 ${cx + 34} 80 L${cx + 26} 124 L${cx - 26} 124 Z`} fill={T} fillOpacity=".08" stroke={T} strokeOpacity=".5" strokeWidth="2" />
      {/* guías de hombros */}
      <line x1={cx - 34} y1="80" x2={cx - 34} y2="20" stroke={T} strokeOpacity=".45" strokeDasharray="3 3" />
      <line x1={cx + 34} y1="80" x2={cx + 34} y2="20" stroke={T} strokeOpacity=".45" strokeDasharray="3 3" />
      <text x={cx - 34} y="14" textAnchor="middle" style={{ ...txt, fontSize: 8, opacity: 0.6 }}>hombro</text>
      <text x={cx + 34} y="14" textAnchor="middle" style={{ ...txt, fontSize: 8, opacity: 0.6 }}>hombro</text>
      {/* brazos y manos */}
      <line x1={cx - 34} y1="82" x2={cx - a.mano} y2="30" stroke={C} strokeWidth="3" strokeLinecap="round" />
      <line x1={cx + 34} y1="82" x2={cx + a.mano} y2="30" stroke={C} strokeWidth="3" strokeLinecap="round" />
      <rect x={cx - a.mano - 6} y="19" width="12" height="14" rx="4" fill={C} />
      <rect x={cx + a.mano - 6} y="19" width="12" height="14" rx="4" fill={C} />
    </Marco>
  )
}

// ---------------------------------------------------------------- Banco
function Banco({ grados = 30 }) {
  const declinado = grados < 0
  const rad = (Math.abs(grados) * Math.PI) / 180
  const L = 78
  // asiento horizontal de 40 a 90; respaldo desde el punto 90,100
  const px = 92
  const py = declinado ? 82 : 100
  const fx = px + L * Math.cos(rad)
  const fy = declinado ? py + L * Math.sin(rad) * 0.55 : py - L * Math.sin(rad)
  const pie = declinado
    ? 'Banco declinado: la cabeza queda más abajo que la cadera. Asegura los pies en los rodillos.'
    : grados >= 80
      ? 'Respaldo casi vertical, espalda apoyada.'
      : `Respaldo a ${grados}°. Más inclinado trabaja más el hombro.`
  return (
    <Marco titulo="Inclinación del banco" pie={pie}>
      <line x1="20" y1="118" x2="190" y2="118" stroke={T} strokeOpacity=".35" strokeWidth="2" />
      {/* patas */}
      <line x1="48" y1={py + 4} x2="48" y2="118" stroke={T} strokeOpacity=".45" strokeWidth="3" />
      <line x1="86" y1={py + 4} x2="86" y2="118" stroke={T} strokeOpacity=".45" strokeWidth="3" />
      {/* asiento */}
      <line x1="34" y1={py} x2={px} y2={py} stroke={T} strokeOpacity=".7" strokeWidth="8" strokeLinecap="round" />
      {/* respaldo recomendado */}
      <line x1={px} y1={py} x2={fx} y2={fy} stroke={C} strokeWidth="8" strokeLinecap="round" />
      {/* arco del ángulo */}
      {!declinado && grados > 0 && (
        <path d={`M${px + 30} ${py} A30 30 0 0 0 ${px + 30 * Math.cos(rad)} ${py - 30 * Math.sin(rad)}`} fill="none" stroke={C} strokeWidth="1.5" />
      )}
      <text x={declinado ? 104 : px + 36} y={declinado ? 74 : py - 8} style={{ ...txtC, fontSize: 13 }}>
        {declinado ? 'declinado' : `${grados}°`}
      </text>
    </Marco>
  )
}

// ---------------------------------------------------------------- Pies (postura)
const POSTURAS = {
  cadera: { sep: 16, rot: 0, pie: 'Pies al ancho de la cadera, puntas al frente.' },
  hombros: { sep: 26, rot: 12, pie: 'Pies al ancho de los hombros, puntas un poco hacia afuera.' },
  amplio: { sep: 36, rot: 22, pie: 'Pies algo más abiertos que los hombros, puntas hacia afuera.' },
}

function Postura({ ancho = 'hombros' }) {
  const p = POSTURAS[ancho] || POSTURAS.hombros
  const cx = 100
  return (
    <Marco titulo="Posición de los pies" pie={p.pie}>
      {/* hombros como referencia (vista desde arriba) */}
      <rect x={cx - 30} y="14" width="60" height="16" rx="8" fill={T} fillOpacity=".08" stroke={T} strokeOpacity=".45" strokeWidth="1.5" />
      <text x={cx} y="25" textAnchor="middle" style={{ ...txt, fontSize: 8, opacity: 0.7 }}>hombros</text>
      <line x1={cx - 26} y1="30" x2={cx - 26} y2="122" stroke={T} strokeOpacity=".3" strokeDasharray="3 3" />
      <line x1={cx + 26} y1="30" x2={cx + 26} y2="122" stroke={T} strokeOpacity=".3" strokeDasharray="3 3" />
      <Pie x={cx - p.sep} y={88} rot={-p.rot} escala={1.5} />
      <Pie x={cx + p.sep} y={88} rot={p.rot} escala={1.5} />
      {p.rot > 0 && (
        <text x={cx} y="124" textAnchor="middle" style={{ ...txt, fontSize: 8.5, fill: C, fontWeight: 700 }}>
          rodillas en dirección de las puntas
        </text>
      )}
    </Marco>
  )
}

// ---------------------------------------------------------------- Polea
const POLEAS = {
  alta: { y: 22, nombre: 'Alta' },
  ojos: { y: 40, nombre: 'Altura de los ojos' },
  pecho: { y: 60, nombre: 'Altura del pecho' },
  media: { y: 70, nombre: 'Media' },
  baja: { y: 112, nombre: 'Baja' },
}

function Polea({ altura = 'alta' }) {
  const p = POLEAS[altura] || POLEAS.alta
  const marcas = [22, 40, 58, 76, 94, 112]
  return (
    <Marco titulo="Altura de la polea" pie={`Coloca la polea en la posición: ${p.nombre.toLowerCase()}.`}>
      {/* columna */}
      <rect x="30" y="10" width="22" height="114" rx="4" fill={T} fillOpacity=".06" stroke={T} strokeOpacity=".5" strokeWidth="1.5" />
      {marcas.map((y) => <circle key={y} cx="41" cy={y} r="2" fill={T} fillOpacity=".35" />)}
      {/* polea */}
      <circle cx="41" cy={p.y} r="8" fill={C} />
      <circle cx="41" cy={p.y} r="3" fill="#fff" />
      <line x1="49" y1={p.y} x2="110" y2={p.y} stroke={C} strokeWidth="2" />
      {/* persona de referencia */}
      <circle cx="140" cy="28" r="9" fill="none" stroke={T} strokeOpacity=".55" strokeWidth="2" />
      <line x1="140" y1="37" x2="140" y2="84" stroke={T} strokeOpacity=".55" strokeWidth="2" />
      <line x1="140" y1="84" x2="130" y2="124" stroke={T} strokeOpacity=".55" strokeWidth="2" />
      <line x1="140" y1="84" x2="150" y2="124" stroke={T} strokeOpacity=".55" strokeWidth="2" />
      <text x="112" y={p.y - 5} style={txtC}>{p.nombre}</text>
    </Marco>
  )
}

// ---------------------------------------------------------------- Manijas (máquina sentado)
const MANIJAS = {
  pecho: { y: 62, nombre: 'pecho medio', pie: 'Sube o baja el asiento hasta que las manijas queden a la altura del pecho medio.' },
  hombros: { y: 46, nombre: 'hombros', pie: 'Ajusta el asiento: manijas a la altura de los hombros.' },
  abdomen: { y: 76, nombre: 'abdomen alto', pie: 'Ajusta el asiento: manijas a la altura del abdomen alto.' },
}

function Manijas({ nivel = 'pecho' }) {
  const m = MANIJAS[nivel] || MANIJAS.pecho
  return (
    <Marco titulo="Altura del asiento" pie={m.pie}>
      {/* respaldo y asiento */}
      <line x1="44" y1="20" x2="50" y2="96" stroke={T} strokeOpacity=".45" strokeWidth="7" strokeLinecap="round" />
      <line x1="50" y1="98" x2="100" y2="98" stroke={T} strokeOpacity=".45" strokeWidth="7" strokeLinecap="round" />
      <line x1="76" y1="102" x2="76" y2="124" stroke={T} strokeOpacity=".35" strokeWidth="3" />
      {/* flecha de ajuste */}
      <path d="M20 84 v24 M14 90 l6 -6 6 6 M14 102 l6 6 6 -6" stroke={T} strokeOpacity=".6" strokeWidth="1.5" fill="none" />
      {/* persona sentada */}
      <circle cx="62" cy="26" r="9" fill="none" stroke={T} strokeOpacity=".7" strokeWidth="2" />
      <line x1="60" y1="36" x2="62" y2="92" stroke={T} strokeOpacity=".7" strokeWidth="3" />
      <line x1="62" y1="92" x2="102" y2="92" stroke={T} strokeOpacity=".7" strokeWidth="3" />
      <line x1="102" y1="92" x2="104" y2="122" stroke={T} strokeOpacity=".7" strokeWidth="3" />
      {/* brazo hacia la manija */}
      <line x1="61" y1="44" x2="118" y2={m.y} stroke={C} strokeWidth="3" strokeLinecap="round" />
      <line x1="128" y1="10" x2="128" y2="124" stroke={T} strokeOpacity=".25" strokeWidth="6" />
      <rect x="116" y={m.y - 6} width="18" height="12" rx="4" fill={C} />
      <line x1="40" y1={m.y} x2="196" y2={m.y} stroke={C} strokeWidth="1" strokeDasharray="3 3" />
      <text x="196" y={m.y - 6} textAnchor="end" style={{ ...txtC, fontSize: 9 }}>{m.nombre}</text>
    </Marco>
  )
}

// ---------------------------------------------------------------- Eje de rodilla
function Eje({ rodillo = 'tobillo' }) {
  const enTalon = rodillo === 'talon'
  return (
    <Marco
      titulo="Rodilla y rodillo"
      pie={enTalon
        ? 'Rodilla alineada con el eje de la máquina y rodillo justo encima del talón.'
        : 'Rodilla alineada con el eje de la máquina y rodillo justo encima del tobillo.'}
    >
      {/* asiento */}
      <line x1="16" y1="70" x2="86" y2="70" stroke={T} strokeOpacity=".4" strokeWidth="7" strokeLinecap="round" />
      {/* muslo y pierna */}
      <line x1="22" y1="62" x2="92" y2="62" stroke={T} strokeOpacity=".75" strokeWidth="9" strokeLinecap="round" />
      <line x1="92" y1="62" x2="98" y2="118" stroke={T} strokeOpacity=".75" strokeWidth="8" strokeLinecap="round" />
      {/* eje de la máquina */}
      <circle cx="92" cy="62" r="12" fill="none" stroke={C} strokeWidth="2" strokeDasharray="4 3" />
      <circle cx="92" cy="62" r="3" fill={C} />
      <text x="110" y="52" style={txtC}>eje = rodilla</text>
      {/* rodillo */}
      <circle cx={enTalon ? 90 : 106} cy={enTalon ? 108 : 106} r="7" fill={C} />
      <text x="118" y="110" style={txtC}>{enTalon ? 'sobre el talón' : 'sobre el tobillo'}</text>
    </Marco>
  )
}

// ---------------------------------------------------------------- Línea del cuerpo
function Linea({ apoyo = 'manos' }) {
  const mano = apoyo === 'antebrazos'
  return (
    <Marco titulo="Cuerpo en línea recta" pie="Cabeza, cadera y talones alineados: aprieta abdomen y glúteos.">
      <line x1="10" y1="114" x2="190" y2="114" stroke={T} strokeOpacity=".35" strokeWidth="2" />
      <circle cx="34" cy={mano ? 76 : 58} r="9" fill="none" stroke={T} strokeOpacity=".7" strokeWidth="2" />
      <line x1="44" y1={mano ? 80 : 64} x2="176" y2="108" stroke={T} strokeOpacity=".75" strokeWidth="6" strokeLinecap="round" />
      {mano ? (
        <path d="M50 84 L50 112 L34 112" stroke={T} strokeOpacity=".75" strokeWidth="4" fill="none" strokeLinecap="round" />
      ) : (
        <line x1="50" y1="66" x2="50" y2="112" stroke={T} strokeOpacity=".75" strokeWidth="4" strokeLinecap="round" />
      )}
      <line x1="26" y1={mano ? 74 : 58} x2="186" y2="106" stroke={C} strokeWidth="1.8" strokeDasharray="5 4" />
      <path d="M100 44 q-10 14 0 26" stroke="#e11d48" strokeWidth="1.5" fill="none" opacity=".75" />
      <text x="106" y="54" style={{ ...txt, fontSize: 9, fill: '#e11d48' }}>sin hundir la cadera</text>
    </Marco>
  )
}

// ---------------------------------------------------------------- Codos a 45°
function Codos() {
  return (
    <Marco titulo="Codos a unos 45°" pie="Vista desde arriba: los codos no se abren en cruz (90°).">
      <ellipse cx="100" cy="78" rx="30" ry="40" fill={T} fillOpacity=".08" stroke={T} strokeOpacity=".5" strokeWidth="2" />
      <circle cx="100" cy="30" r="11" fill="none" stroke={T} strokeOpacity=".6" strokeWidth="2" />
      {/* 90° descartado */}
      <line x1="72" y1="52" x2="20" y2="52" stroke={T} strokeOpacity=".3" strokeWidth="4" strokeLinecap="round" />
      <line x1="128" y1="52" x2="180" y2="52" stroke={T} strokeOpacity=".3" strokeWidth="4" strokeLinecap="round" />
      <text x="22" y="46" style={{ ...txt, fontSize: 9, opacity: 0.55 }}>90° ✕</text>
      {/* 45° recomendado */}
      <line x1="74" y1="56" x2="36" y2="94" stroke={C} strokeWidth="5" strokeLinecap="round" />
      <line x1="126" y1="56" x2="164" y2="94" stroke={C} strokeWidth="5" strokeLinecap="round" />
      <text x="150" y="112" style={txtC}>45°</text>
    </Marco>
  )
}

// ---------------------------------------------------------------- Bicicleta
function Bici() {
  return (
    <Marco titulo="Altura del asiento" pie="Con el pedal abajo, la rodilla queda casi estirada (apenas flexionada).">
      <circle cx="120" cy="96" r="20" fill="none" stroke={T} strokeOpacity=".4" strokeWidth="2" />
      <line x1="70" y1="40" x2="120" y2="96" stroke={T} strokeOpacity=".45" strokeWidth="5" />
      <line x1="56" y1="38" x2="86" y2="38" stroke={T} strokeOpacity=".7" strokeWidth="6" strokeLinecap="round" />
      {/* pierna */}
      <line x1="72" y1="34" x2="104" y2="76" stroke={C} strokeWidth="5" strokeLinecap="round" />
      <line x1="104" y1="76" x2="118" y2="116" stroke={C} strokeWidth="5" strokeLinecap="round" />
      <circle cx="104" cy="76" r="3.5" fill="#fff" stroke={C} strokeWidth="2" />
      <text x="132" y="70" style={txtC}>casi recta</text>
      <circle cx="120" cy="116" r="4" fill={T} fillOpacity=".7" />
    </Marco>
  )
}

const DIBUJOS = {
  prensa: Prensa,
  prensa_abierta: PrensaAbierta,
  agarre: Agarre,
  banco: Banco,
  postura: Postura,
  polea: Polea,
  manijas: Manijas,
  eje: Eje,
  linea: Linea,
  codos: Codos,
  bici: Bici,
}

/** Fila deslizable de diagramas. graficos: [{ tipo, ...props }] */
export default function DiagramaColocacion({ graficos = [], className = '' }) {
  const lista = graficos.filter((g) => DIBUJOS[g?.tipo])
  if (!lista.length) return null
  return (
    <div className={`${className} -mx-1 flex snap-x gap-2 overflow-x-auto px-1 pb-1 [scrollbar-width:thin]`}>
      {lista.map((g, i) => {
        const Dibujo = DIBUJOS[g.tipo]
        return <Dibujo key={`${g.tipo}-${i}`} {...g} />
      })}
    </div>
  )
}
