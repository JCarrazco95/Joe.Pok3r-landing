/**
 * Contenido de la landing pública de Joe.Pok3r.
 * (Los medios en R2 viven en ./medios.ts y se suman a `reels` y `galeria`.)
 *
 * Este archivo es la ÚNICA fuente de verdad de la página: textos, enlaces,
 * estadísticas y galería. Para actualizar la landing no hace falta tocar JSX.
 *
 * TODO (Joe / Analy·sys): las entradas marcadas con `url: null` salen como
 * "Próximamente" porque todavía no tenemos la URL real. En cuanto la tengas,
 * pega la URL y el botón se activa solo.
 */

import { galeriaR2, reelsR2 } from './medios'

export type RedSocial =
  | 'instagram'
  | 'tiktok'
  | 'youtube'
  | 'facebook'
  | 'x'
  | 'twitch'
  | 'kick'
  | 'whatsapp'
  | 'trofeo'
  | 'web'

export type Enlace = {
  id: string
  etiqueta: string
  /** Línea de apoyo que se lee debajo de la etiqueta. */
  detalle: string
  icono: RedSocial
  /** `null` = aún no tenemos la URL; el botón se muestra deshabilitado. */
  url: string | null
  /** Resalta el enlace con el borde dorado. Máximo uno o dos. */
  destacado?: boolean
  /** Ficha de la fila de fichas de Redes. Sin ella, el enlace sólo sale en la lista. */
  ficha?: {
    sigla: string
    color: string
    /** Lo que se lee bajo la ficha, si `etiqueta` es demasiado larga. */
    nombre?: string
  }
}

export type Reel = {
  src: string
  poster: string
  titulo: string
  /** Duración en segundos, para el badge de la tarjeta. */
  seg: number
  /** Proporción real del archivo. Los verticales se muestran con barras. */
  vertical?: boolean
}

/**
 * Los torneos que cubre la galería. El orden es el del filtro, de más reciente
 * a más viejo; `corto` es lo que cabe en el chip en un teléfono.
 */
/**
 * Historial de resultados, del más reciente al más viejo.
 *
 * Los cobros salen de la ficha de The Hendon Mob (pokerdb.thehendonmob.com,
 * jugador n=541062). Los premios van en la moneda local del torneo. Lo que no
 * está en Hendon Mob (High Roller del Jubilee, Main Event 2023, Opener) se
 * conserva con su fuente propia o con `puesto: null`.
 *
 * Sólo entran torneos con participación comprobada. Un `puesto: null` es
 * deliberado: significa que jugó y todavía no se registró dónde quedó, no que
 * se fue sin cobrar. Rellenarlo es de las pocas cosas de esta landing que hay
 * que hacer a mano, y vale la pena hacerla bien: es el respaldo de todo lo
 * demás que dice la página.
 */
export const resultados: Resultado[] = [
  // Online, de la pieza de Joe (Victoria-GG, 25 dic 2026).
  {
    fecha: '2026-12-25',
    torneo: 'Bounty Hunters Turbo Special $215',
    serie: 'GGPoker',
    sede: 'En línea',
    buyIn: '$215 USD',
    puesto: 1,
    field: 46,
    premio: '$2,822.61 USD',
    nota: 'Campeón: $1,297.61 de premio y $1,525 en bounties',
  },
  // WPT World Championship (Wynn Las Vegas, dic 2026). Puesto y premio salen de
  // las piezas de Joe; el PLO además del comprobante de Wynn (7 dic). Las fechas
  // del Prime y del Main son aproximadas: confirmar con Joe.
  {
    fecha: '2026-12-17',
    torneo: 'Main Event · Event #27',
    serie: 'WPT World Championship',
    sede: 'Wynn Las Vegas',
    buyIn: '$10,400 USD',
    puesto: null,
    nota: 'Cerró el día 1 con 264,000 fichas',
  },
  {
    fecha: '2026-12-16',
    torneo: 'Prime Championship $5M GTD · Event #11',
    serie: 'WPT World Championship',
    sede: 'Wynn Las Vegas',
    buyIn: '$1,100 USD',
    puesto: 358,
    field: 8846,
    premio: '$3,260 USD',
  },
  {
    fecha: '2026-12-07',
    torneo: 'PLO Mystery Bounty $500K GTD · Event #13',
    serie: 'WPT World Championship',
    sede: 'Wynn Las Vegas',
    puesto: 45,
    field: 541,
    premio: '$2,561 USD',
  },
  // Panamá y el online salen de la app de la WSOP (perfil de Joe Vega, captura
  // del 16 nov 2026). Los premios van en USD, como los muestra la app.
  {
    fecha: '2026-11-09',
    torneo: '#4 $600 Mystery Bounty',
    serie: 'WSOP Circuit Panamá',
    sede: 'Ciudad de Panamá',
    buyIn: '$600 USD',
    puesto: 5,
    field: 376,
    premio: '$4,220 USD',
  },
  {
    fecha: '2026-11-07',
    torneo: '#3 $1,700 No-Limit Hold’em Main Event',
    serie: 'WSOP Circuit Panamá',
    sede: 'Ciudad de Panamá',
    buyIn: '$1,700 USD',
    puesto: 32,
    field: 596,
    premio: '$7,690 USD',
  },
  {
    // La fecha sale de las capturas del 24 oct 2026 (carpeta torneos/HOUSTON).
    // El puesto no está en ninguna: las capturas son del reloj y de la tabla de
    // premios en mitad del torneo, no del cierre. Se deja en null a propósito.
    fecha: '2026-10-24',
    torneo: '$400 NL Hold’em · Single Day $100K',
    serie: 'Texas Card House',
    sede: 'Texas Card House · Houston, Texas',
    buyIn: '$400 USD',
    puesto: null,
    field: 265,
    nota: 'Jugó el torneo de $100,000 GTD, con 265 entradas',
  },
  {
    fecha: '2026-09-17',
    torneo: 'Main Event · Ring Event #13',
    serie: 'WSOP Circuit Austin',
    sede: 'Austin, Texas',
    buyIn: '$1,700 USD',
    puesto: 92,
    field: 2090,
    premio: '$4,780 USD',
  },
  {
    fecha: '2026-09-14',
    torneo: 'Monster Stack · Ring Event #9',
    serie: 'WSOP Circuit Austin',
    sede: 'Austin, Texas',
    buyIn: '$400 USD',
    puesto: 43,
    field: 1702,
    premio: '$1,950 USD',
  },
  {
    fecha: '2026-09-07',
    torneo: 'Pot Limit Omaha Championship · Ring Event #9',
    serie: 'WSOP Circuit México',
    sede: 'Big Bola Casinos · CDMX',
    buyIn: '$12,800 MXN',
    puesto: 10,
    field: 166,
    premio: '$30,900 MXN',
  },
  {
    fecha: '2026-09-02',
    torneo: '#2 Mini Main Event',
    serie: 'WSOP Circuit México',
    sede: 'Big Bola Casinos · CDMX',
    buyIn: '$8,000 MXN',
    puesto: 138,
    // 1,190 es el total de entradas (app de la WSOP); 184 fue sólo el Day 1A.
    field: 1190,
    premio: '$16,000 MXN',
    nota: 'Cerró el Day 1A 5.º del field con 296,000 en fichas',
  },
  {
    fecha: '2026-09-01',
    torneo: '#1 The Opener Mystery Bounty',
    serie: 'WSOP Circuit México',
    sede: 'Big Bola Casinos · CDMX',
    puesto: null,
    nota: 'Jugó el Day 1C',
  },
  {
    fecha: '2026-08-31',
    torneo: 'High Roller 2.5M GTD',
    sede: 'Jubilee Poker Room · CDMX',
    puesto: 6,
    field: 112,
    premio: '$160,000 MXN',
    nota: 'Llegó a la mesa final con 615,000 en fichas',
  },
  {
    fecha: '2026-08-10',
    torneo: '#2 $300 Gladiators of Poker $3M GTD',
    serie: 'WSOP Online',
    sede: 'En línea',
    buyIn: '$300 USD',
    puesto: 486,
    field: 17077,
    premio: '$1,136.32 USD',
  },
  {
    fecha: '2023-07-03',
    torneo: 'Main Event · Evento #76',
    serie: 'World Series of Poker',
    sede: 'Horseshoe & Paris · Las Vegas',
    buyIn: '$10,000 USD',
    puesto: null,
  },
  {
    fecha: '2017-07-22',
    torneo: 'Nightly Event',
    sede: 'Aria Resort & Casino · Las Vegas',
    buyIn: '$125 USD',
    puesto: 9,
    premio: '$231 USD',
  },
  {
    fecha: '2017-06-18',
    torneo: '7PM Turbo',
    serie: 'Rio Daily Deepstacks',
    sede: 'Rio · Las Vegas',
    buyIn: '$365 USD',
    puesto: 3,
    premio: '$5,972 USD',
  },
  {
    fecha: '2017-05-05',
    torneo: 'Daily Event',
    sede: 'Aria Resort & Casino · Las Vegas',
    buyIn: '$240 USD',
    puesto: 4,
    premio: '$1,435 USD',
  },
  {
    fecha: '2017-05-04',
    torneo: 'Daily Event',
    sede: 'Aria Resort & Casino · Las Vegas',
    buyIn: '$125 USD',
    puesto: 7,
    premio: '$359 USD',
  },
]

export const eventos = [
  { id: 'houston-tch', corto: 'Houston', nombre: 'Single Day $100K · Texas Card House, Houston' },
  { id: 'wsop-circuit', corto: 'WSOP Circuit', nombre: 'WSOP Circuit CDMX · Big Bola Casinos' },
  { id: 'wsop-vegas', corto: 'WSOP Las Vegas', nombre: 'World Series of Poker · Las Vegas' },
  { id: 'high-roller', corto: 'High Roller', nombre: 'High Roller 2.5M GTD · Jubilee Poker Room' },
] as const

export type EventoId = (typeof eventos)[number]['id']

export type Resultado = {
  /** Cierre del torneo, en ISO. Se usa para ordenar, no se muestra crudo. */
  fecha: string
  torneo: string
  /** La serie a la que pertenece, si es parte de una. */
  serie?: string
  sede: string
  buyIn?: string
  /**
   * Puesto final. `null` significa "jugado, resultado sin registrar" — no
   * significa que no cobró. Es la diferencia entre no saber y saber que no.
   */
  puesto: number | null
  /** Cuántos entraron. Sin esto un puesto no dice gran cosa. */
  field?: number
  /** Premio ya formateado, con su moneda. Las monedas no se mezclan solas. */
  premio?: string
  nota?: string
}

export type Foto = {
  src: string
  alt: string
  pie: string
  ancho: number
  alto: number
  evento: EventoId
}

/**
 * Aviso de "jugando ahora".
 *
 * Se enciende cuando Joe entra a un torneo y se apaga cuando sale. Es lo único
 * de la landing que cambia en horas y no en semanas: por eso vive suelto arriba
 * del todo, para encontrarlo rápido desde el teléfono en el casino.
 *
 * Cambiar `activo` y empujar el commit basta — Vercel redespliega solo. Si algún
 * día hace falta encenderlo sin desplegar, habría que mover esto a una fuente
 * que la página consulte en caliente; hoy no compensa.
 */
export const enVivo = {
  /** El interruptor. En false el aviso no se renderiza. */
  activo: false,

  /** Qué está jugando. Sale tal cual, así que escríbelo como quieres leerlo. */
  evento: 'WSOP Circuit México · #2 Mini Main Event',

  /** Detalle opcional: nivel, stack, mesa. Vacío se omite. */
  detalle: '',

  /**
   * Enlace a la cobertura en vivo. `null` deja el aviso sin enlace.
   *
   * Se queda en null a propósito, y no por pereza: para el WSOP Circuit CDMX
   * 2026 no existe una página pública donde se vea el stack de un jugador.
   * Lo comprobado en septiembre de 2026:
   *
   *   · wsop.com — la página del evento sólo trae el calendario y remite a la app
   *   · WSOP LIVE — gratis, pero sólo app móvil: sin web ni URL por jugador
   *   · PokerNews — no cubrió esta parada
   *   · Código Poker — aliado oficial, pero no abrió liveblog para el Circuit CDMX;
   *     su cobertura salió por redes y por el stream de PokerGO en Español
   *
   * Un aviso sin enlace que dice la verdad vale más que un enlace que promete
   * seguimiento y lleva a un calendario. Si en otra serie sí hay liveblog
   * público, se pega aquí y el aviso se vuelve enlace solo.
   */
  url: null as string | null,
} as const

export const joe = {
  alias: 'Joe.Pok3r',
  nombre: 'Joe Vega',
  rol: 'Jugador recreativo de Texas Hold’em',
  ubicacion: 'México',
  avatar: '/avatar.webp',
  /**
   * Fotos de fondo del hero, que rotan cada 5 s. `foco` es el punto horizontal
   * (0 a 1) que se mantiene a la vista al recortar con `object-fit: cover`.
   */
  fotosHero: [
    { src: '/hero/joe-1.webp', foco: 0.5 },
    { src: '/hero/joe-2.webp', foco: 0.47 },
    { src: '/hero/joe-3.webp', foco: 0.5 },
  ],
  /** Marquesina de la marca. PNG con fondo recortado: va sobre el paño. */
  logo: '/logo.png',

  /** Dos frases. Es lo primero que lee alguien que llega desde Instagram. */
  bio:
    'Más de 20 años en las mesas, siempre por gusto. Empecé jugando en casa ' +
    'con amigos y familia; hoy juego torneos y cash, en vivo y en línea.',

  /**
   * La historia larga, en párrafos. Es la bio que dictó Joe: si se edita, que
   * sea con sus palabras — el tono de primera persona es parte del punto.
   */
  historia: [
    'Empecé a jugar poker hace poco más de 20 años de manera recreativa, en ' +
      'casa de amigos y con familia, porque no tenía la edad para entrar a ' +
      'casinos. Me sirvió para entender las reglas del juego.',
    'Cuando tuve la edad legal para jugar en casinos, probé suerte en Las ' +
      'Vegas. Ahí el aprendizaje fue más duro: va gente de todo el mundo, con ' +
      'estrategias distintas y muchos jugando a nivel profesional.',
    'Lo mío siempre ha sido recreativo, pero he participado en torneos de gran ' +
      'envergadura, como el Main Event de la WSOP.',
    'Me gusta jugar en plataformas en línea, y también cash en línea y en vivo.',
  ],

  /** Dónde juega en línea. No son enlaces: no tenemos su usuario en cada una. */
  plataformas: ['GGPoker', 'PokerStars'],

  /** Aparece bajo las estadísticas, como pie del bloque de resultados. */
  logroTitulo: 'High Roller 2.5M GTD',
  logroSede: 'WSOP Circuit · Big Bola Casinos, CDMX',

  stats: [
    { valor: '6.º', etiqueta: 'Lugar', nota: 'High Roller 2.5M GTD' },
    { valor: '$160K', etiqueta: 'Premio', nota: 'Bolsa del evento' },
    { valor: '9/112', etiqueta: 'Mesa final', nota: 'Field completo' },
  ],

} as const

export const enlaces: Enlace[] = [
  {
    id: 'instagram',
    etiqueta: 'Instagram',
    detalle: 'Día a día del grind y las series',
    icono: 'instagram',
    url: 'https://www.instagram.com/joe.pok3r/',
    destacado: true,
    ficha: { sigla: 'IG', color: '#d6334b' },
  },
  {
    id: 'tiktok',
    etiqueta: 'TikTok',
    detalle: 'Manos, bad beats y clips de mesa',
    icono: 'tiktok',
    url: 'https://www.tiktok.com/@joe.pok3r',
    ficha: { sigla: 'TT', color: '#18181b' },
  },
  {
    id: 'youtube',
    etiqueta: 'YouTube',
    detalle: 'Análisis de manos y vlogs de torneo',
    icono: 'youtube',
    url: 'https://www.youtube.com/@Joe.Pok3r',
    ficha: { sigla: 'YT', color: '#b91c1c' },
  },
  {
    id: 'facebook',
    etiqueta: 'Facebook',
    detalle: 'Publicaciones y novedades',
    icono: 'facebook',
    url: 'https://www.facebook.com/joe.pok3r',
    ficha: { sigla: 'FB', color: '#3b6fe0' },
  },
  {
    id: 'twitch',
    etiqueta: 'Twitch',
    detalle: 'Sesiones en vivo',
    icono: 'twitch',
    url: 'https://www.twitch.tv/joe_pok3r',
    ficha: { sigla: 'TW', color: '#7c3aed' },
  },
  {
    id: 'kick',
    etiqueta: 'Kick',
    detalle: 'Directos y clips',
    icono: 'kick',
    url: 'https://kick.com/joe-pok3r',
    ficha: { sigla: 'KK', color: '#16a34a' },
  },
  {
    id: 'hendon-mob',
    etiqueta: 'The Hendon Mob',
    detalle: 'Registro oficial de cobros en torneos',
    icono: 'trofeo',
    url: 'https://pokerdb.thehendonmob.com/player.php?a=r&n=541062',
  },
  {
    id: 'resultados',
    etiqueta: 'Resultados',
    detalle: 'Historial de torneos y premios',
    icono: 'trofeo',
    // Ancla a la sección de esta misma página, no un sitio externo.
    url: '#resultados',
  },
  {
    id: 'codigo-poker',
    etiqueta: 'Cobertura · Código Poker MX',
    detalle: 'Reportes del High Roller y del Main Event',
    icono: 'web',
    url: 'https://www.instagram.com/codigopokermx/',
    ficha: { sigla: 'CP', color: '#1f8a5b', nombre: 'Código Poker' },
  },
  {
    id: 'contacto',
    etiqueta: 'Contacto y patrocinios',
    detalle: 'Staking, colaboraciones y prensa',
    icono: 'whatsapp',
    url: null,
    destacado: true,
  },
]

/**
 * Clips del WSOP Circuit en Big Bola Casinos.
 *
 * Ojo: los clips de aquí son 16:9 horizontal, no 9:16, y por eso las tarjetas
 * también son 16:9. El soporte para verticales sigue vivo (`vertical: true`,
 * que los muestra completos con barras en vez de recortarlos), aunque hoy no lo
 * use ninguno. Si llegan varios verticales, conviene reconsiderar la tarjeta.
 *
 * Los pósters se sacaron de un fotograma de cada video: sin ellos las tarjetas
 * se ven negras hasta que el navegador decide cargar metadata.
 */
const reelsLocales: Reel[] = [
  {
    src: '/reels/reel-9.mp4',
    poster: '/reels/poster-9.webp',
    titulo: 'La sala llena · Day 1A',
    seg: 34,
    vertical: true,
  },
  {
    src: '/reels/reel-8.mp4',
    poster: '/reels/poster-8.webp',
    titulo: 'El anillo del Circuit en pantalla',
    seg: 19,
    vertical: true,
  },
  {
    src: '/reels/reel-7.mp4',
    poster: '/reels/poster-7.webp',
    titulo: 'Mini Main Event · antes de sentarse',
    seg: 54,
  },
  {
    src: '/reels/reel-6.mp4',
    poster: '/reels/poster-6.webp',
    titulo: 'Día 1C · The Opener Mystery Bounty',
    seg: 29,
  },
  {
    src: '/reels/reel-5.mp4',
    poster: '/reels/poster-5.webp',
    titulo: 'Ocho minutos para el arranque',
    seg: 55,
  },
  {
    src: '/reels/reel-4.mp4',
    poster: '/reels/poster-4.webp',
    titulo: 'Recorrido por la sala de torneo',
    seg: 28,
  },
  {
    src: '/reels/reel-1.mp4',
    poster: '/reels/poster-1.webp',
    titulo: 'Mural de fichas · WSOP Circuit Events',
    seg: 9,
  },
  {
    src: '/reels/reel-3.mp4',
    poster: '/reels/poster-3.webp',
    titulo: 'World Series of Poker · CDMX',
    seg: 15,
  },
  {
    src: '/reels/reel-2.mp4',
    poster: '/reels/poster-2.webp',
    titulo: 'Entrada a Big Bola Casinos',
    seg: 2,
  },
]

/** Primero los de R2 (Houston, Austin, CDMX), luego los que viven en `public/`. */
export const reels: Reel[] = [...reelsR2, ...reelsLocales]

/**
 * El orden NO es decorativo: `column-count` llena las columnas en secuencia, así
 * que esta secuencia es la que hace que el masonry cierre parejo con 2 columnas
 * (móvil) y con 3 (escritorio). Si agregas fotos, revisa cómo quedan los pies
 * de columna antes de dar por buena la mezcla.
 */
const galeriaLocal: Foto[] = [
  {
    src: '/quinto-lugar-296k.webp',
    alt: 'Conteo de fichas del Mini Main Event con Joe Vega quinto del field con 296,000',
    pie: '5.º del field · 296K (74 BB)',
    ancho: 773,
    alto: 1178,
    evento: 'wsop-circuit',
  },
  {
    src: '/conteo-mini-main.webp',
    alt: 'Conteo de fichas del Mini Main Event con Joe Vega en el puesto 13 con 64,200',
    pie: '13.º con 64.2K',
    ancho: 844,
    alto: 1229,
    evento: 'wsop-circuit',
  },
  {
    src: '/conteo-mesa-final.webp',
    alt: 'Gráfico de conteo de fichas de la mesa final del High Roller 2.5M GTD',
    pie: 'Conteo de fichas · mesa final',
    ancho: 736,
    alto: 905,
    evento: 'high-roller',
  },
  {
    src: '/wsop-live-mesa-25.webp',
    alt: 'Pantalla de la app WSOP Live: Salón México, mesa 25, asiento 3, con Joe Vega y 52,000 en fichas',
    pie: 'WSOP Live · mesa 25, asiento 3',
    ancho: 777,
    alto: 1130,
    evento: 'wsop-circuit',
  },
  {
    src: '/wsop-live-mesa-34.webp',
    alt: 'App WSOP Live: mesa 34, asiento 6, con Joe Vega liderando la mesa con 296,000',
    pie: 'Mesa 34 · líder con 296K',
    ancho: 929,
    alto: 1280,
    evento: 'wsop-circuit',
  },
  {
    src: '/cash-game.webp',
    alt: 'Joe.Pok3r en una mesa de cash game con su stack de fichas',
    pie: 'Cash game',
    ancho: 589,
    alto: 1280,
    evento: 'wsop-vegas',
  },
  {
    src: '/mesa-final.webp',
    alt: 'Foto grupal de los nueve finalistas alrededor de la mesa final',
    pie: 'Los 9 de la mesa final',
    ancho: 1400,
    alto: 1400,
    evento: 'high-roller',
  },
  {
    src: '/jubilee-mesa-19.webp',
    alt: 'Joe.Pok3r en la mesa 19 del Jubilee Casino con su stack de fichas',
    pie: 'Mesa 19 · Jubilee Casino',
    ancho: 1024,
    alto: 1280,
    evento: 'high-roller',
  },
  {
    src: '/fichas-tapete-circuit.webp',
    alt: 'Cuatro torres de fichas sobre el tapete del WSOP Circuit CDMX en pleno juego',
    pie: 'Stack en juego',
    ancho: 1050,
    alto: 1400,
    evento: 'wsop-circuit',
  },
  {
    src: '/escenario-wsop-circuit.webp',
    alt: 'Mesa final montada frente a la pantalla del WSOP Circuit México presentado por Big Bola Casinos',
    pie: 'La mesa final, montada',
    ancho: 960,
    alto: 1280,
    evento: 'wsop-circuit',
  },
  {
    src: '/retrato-gorra-j.webp',
    alt: 'Joe.Pok3r con gorra blanca "J" apilando fichas en la mesa',
    pie: 'Día 1 · en acción',
    ancho: 960,
    alto: 1280,
    evento: 'high-roller',
  },
  {
    src: '/boton-dealer-wsop.webp',
    alt: 'Botón de dealer de la WSOP junto a una torre de fichas de Big Bola sobre el tapete',
    pie: 'Botón de dealer · WSOP',
    ancho: 1050,
    alto: 1400,
    evento: 'wsop-circuit',
  },
  {
    src: '/fichas-big-bola.webp',
    alt: 'Fichas de Big Bola Casinos sobre el tapete de la mesa de torneo',
    pie: 'Big Bola Casinos',
    ancho: 1050,
    alto: 1400,
    evento: 'wsop-circuit',
  },
  {
    src: '/bluff-central.webp',
    alt: 'Joe.Pok3r concentrado durante una mano, cobertura de Bluff Central',
    pie: 'Cobertura · Bluff Central',
    ancho: 1400,
    alto: 933,
    evento: 'high-roller',
  },
  {
    src: '/fichas-wsop-dealer.webp',
    alt: 'Botón de dealer de la WSOP junto a torres de fichas con el logo del evento',
    pie: 'Fichas del WSOP Circuit',
    ancho: 1050,
    alto: 1400,
    evento: 'wsop-circuit',
  },
  {
    src: '/con-negreanu.webp',
    alt: 'Joe.Pok3r junto a Daniel Negreanu en la sala de torneo de la WSOP en Las Vegas',
    pie: 'Con Daniel Negreanu',
    ancho: 1050,
    alto: 1400,
    evento: 'wsop-vegas',
  },
  {
    src: '/letras-wsop.webp',
    alt: 'Joe.Pok3r frente a las letras gigantes de WSOP',
    pie: 'Las letras',
    ancho: 960,
    alto: 1280,
    evento: 'wsop-vegas',
  },
  {
    src: '/entrada-wsop-2023.webp',
    alt: 'Joe.Pok3r en la entrada de la World Series of Poker 2023',
    pie: 'La entrada, WSOP 2023',
    ancho: 918,
    alto: 1280,
    evento: 'wsop-vegas',
  },
  {
    src: '/reloj-mini-main.webp',
    alt: 'Reloj del torneo: Mini Main Event Day 1A, bolsa de MX$1,814,400 y 48 jugadores de 184',
    pie: '48 de 184 · bolsa MX$1,814,400',
    ancho: 960,
    alto: 1280,
    evento: 'wsop-circuit',
  },
  {
    src: '/sexto-lugar.webp',
    alt: 'Placa oficial del torneo, a nombre de Joe Vega: 6.º lugar, premio de $160,000',
    pie: '6.º lugar · $160,000',
    ancho: 475,
    alto: 794,
    evento: 'high-roller',
  },
  {
    src: '/paris-las-vegas.webp',
    alt: 'Joe.Pok3r en una mesa del Paris Las Vegas con sudadera de la WSOP y su stack de fichas',
    pie: 'Paris Las Vegas',
    ancho: 1050,
    alto: 1400,
    evento: 'wsop-vegas',
  },
  {
    src: '/sala-wsop-circuit.webp',
    alt: 'Sala de torneo llena de mesas bajo los letreros de WSOP, GGPoker y Big Bola',
    pie: 'La sala, antes del primer reparto',
    ancho: 960,
    alto: 1280,
    evento: 'wsop-circuit',
  },
  {
    src: '/bajo-los-banners.webp',
    alt: 'Joe.Pok3r en su mesa bajo los estandartes de campeones de Chris Ferguson y Shaun Deeb',
    pie: 'Bajo los estandartes de campeones',
    ancho: 1050,
    alto: 1400,
    evento: 'wsop-vegas',
  },
  {
    src: '/buy-in-main-event.webp',
    alt: 'Recibos del buy-in del Main Event de la WSOP 2023: evento 76, diez mil dólares, mesa 629 asiento 7',
    pie: 'Main Event 2023 · $10,000 de buy-in',
    ancho: 960,
    alto: 1280,
    evento: 'wsop-vegas',
  },
  {
    src: '/wsop-circuit-cdmx.webp',
    alt: 'Botón de dealer de la WSOP sobre el logo del WSOP Circuit Events México CDMX impreso en el tapete',
    pie: 'WSOP Circuit · CDMX',
    ancho: 1050,
    alto: 1400,
    evento: 'wsop-circuit',
  },
  {
    src: '/wsop-live-mesa-22.webp',
    alt: 'App WSOP Live: Salón México, mesa 22, asiento 2, con los ocho jugadores arrancando en 40,000',
    pie: 'Mesa 22 · todos en 40K',
    ancho: 969,
    alto: 1229,
    evento: 'wsop-circuit',
  },
  {
    src: '/mesa-wsop-vegas.webp',
    alt: 'Joe.Pok3r concentrado en la mesa durante un evento de la WSOP en Las Vegas',
    pie: 'En juego · WSOP Las Vegas',
    ancho: 1050,
    alto: 1400,
    evento: 'wsop-vegas',
  },
  {
    src: '/stack-25k.webp',
    alt: 'Torres de fichas WSOP de Big Bola, con las de 25,000 encima',
    pie: 'El stack, con las de 25K',
    ancho: 960,
    alto: 1280,
    evento: 'wsop-circuit',
  },
]

/** Las fotos de Houston y CDMX en R2 van al final: no alteran el cierre del masonry de arriba. */
export const galeria: Foto[] = [...galeriaLocal, ...galeriaR2]

/**
 * Tablero de resultados (estilo aeropuerto) de la sección Resultados: dos líneas
 * de hasta 16 caracteres, en mayúsculas. Son resúmenes de `resultados`; si un
 * dato cambia allá, se corrige aquí. Un torneo sin puesto registrado dice lo que
 * se sabe (el Day, el field), nunca un puesto.
 */
export const tablero: readonly (readonly [string, string])[] = [
  ['BOUNTY HUNTERS', '1.º · GGPOKER'],
  ['HIGH ROLLER 2.5M', '6.º · $160K MXN'],
  ['MINI MAIN EVENT', '5.º DAY1A · 296K'],
  ['THE OPENER', 'DAY 1C · CIRCUIT'],
  ['WSOP MAIN EVENT', '#76 · LAS VEGAS'],
  ['JUBILEE CDMX', 'MESA FINAL 9/112'],
  ['MAIN EVENT', '92.º · AUSTIN'],
  ['MONSTER STACK', '43.º · AUSTIN'],
  ['PLO CHAMPIONSHIP', '10.º · CDMX'],
  ['TCH HOUSTON', '265 JUGADORES'],
]

/**
 * Banda "En números". Cada cifra sale de un dato que ya vive en este archivo
 * (bio, `resultados`, galería); si cambia el dato, cambia aquí también.
 */
export const numeros = [
  {
    hasta: 20,
    prefijo: '',
    sufijo: '+',
    etiqueta: 'Años en las mesas',
    detalle: 'De la mesa de la casa al Main Event de Las Vegas',
  },
  {
    hasta: 160000,
    prefijo: '$',
    sufijo: '',
    etiqueta: 'Premio · MXN',
    detalle: '6.º lugar en el High Roller 2.5M GTD · Jubilee Poker Room',
  },
  {
    hasta: 296000,
    prefijo: '',
    sufijo: '',
    etiqueta: 'Fichas al cierre del Day 1A',
    detalle: '5.º del field · Mini Main Event · 184 inscritos',
  },
  {
    hasta: 10000,
    prefijo: '$',
    sufijo: '',
    etiqueta: 'Buy-in · USD',
    detalle: 'WSOP Main Event 2023 · Evento #76 · Las Vegas',
  },
] as const

/**
 * Línea de tiempo de la sección "Historia".
 *
 * El texto de los tres primeros hitos es, palabra por palabra, el de
 * `joe.historia`: es la bio que dictó Joe. `cuando` y `titulo` son los rótulos
 * que ordenan la línea. El último hito suma el dato del High Roller, que ya
 * está en `resultados`.
 */
export const hitos = [
  {
    cuando: 'Hace más de 20 años',
    /** Rótulo corto del riel que acompaña la lectura. */
    riel: '+20 AÑOS',
    titulo: 'En casa, con amigos y familia',
    texto: joe.historia[0],
  },
  {
    cuando: 'Mayoría de edad',
    riel: 'LAS VEGAS',
    titulo: 'Primera vez en Las Vegas',
    texto: joe.historia[1],
  },
  {
    cuando: 'Julio 2023',
    riel: '2023',
    titulo: 'Main Event de la WSOP · Evento #76',
    texto: joe.historia[2],
  },
  {
    cuando: 'Agosto 2026',
    riel: '2026',
    titulo: 'Mesa final del High Roller 2.5M GTD',
    texto: `6.º de 112 y $160,000 MXN. ${joe.historia[3]}`,
  },
] as const

/**
 * La frase de la sección Historia, que se enciende palabra por palabra al hacer
 * scroll. Resume `joe.historia` con las mismas ideas, en primera persona.
 * `resaltes` colorea las palabras que cuentan (clave: la palabra tal cual va en
 * el texto, con su puntuación).
 */
export const frase = {
  texto:
    'Empecé en casa, con amigos y familia, antes de tener edad para entrar a un ' +
    'casino. Hoy juego torneos y cash, del WSOP Circuit al Main Event de Las Vegas.',
  resaltes: {
    'casa,': '#a78bfa',
    'familia,': '#a78bfa',
    WSOP: '#f08a99',
    Circuit: '#f08a99',
    Main: '#d6334b',
    Event: '#d6334b',
    Las: '#d6334b',
    'Vegas.': '#d6334b',
  } as Record<string, string>,
}

/**
 * Modo Panamá (v1.4 · WSOP Circuit Panamá, 5–15 nov 2026).
 *
 * `modoPanama` enciende o apaga todo de un golpe: enlace en la nav, píldora y
 * cuenta regresiva en el hero, la sección #panama y la tarjeta "Próximo torneo"
 * de Resultados. `panamaEstado` es el estado de Joe en el torneo y se cambia a
 * mano (como `enVivo.activo`): empujar el commit basta, Vercel redespliega.
 *
 * Un campo vacío ('') sale como "—": significa que todavía no hay dato, nunca un
 * cero ni un puesto inventado. Se llena con lo que mande Joe.
 */
// Apagado el 4 dic 2026: lo reemplaza el modo Las Vegas (lib/vegas.ts). Los
// resultados de Panamá siguen en Resultados y en Circuito.
export const modoPanama = false

export type PanamaEstadoId = 'previa' | 'jugando' | 'itm' | 'eliminado' | 'campeon'

export const panamaEstado: PanamaEstadoId = 'eliminado'

export const PANAMA_ESTADOS: Record<
  PanamaEstadoId,
  { label: string; color: string; parpadea: boolean; pill: string }
> = {
  previa: { label: 'PREVIA', color: '#a1a1aa', parpadea: false, pill: 'RUMBO A PANAMÁ · WSOP CIRCUIT · 5–15 NOV' },
  jugando: { label: 'JUGANDO', color: '#f08a99', parpadea: true, pill: 'JUGANDO AHORA EN PANAMÁ' },
  itm: { label: 'EN EL DINERO', color: '#f08a99', parpadea: true, pill: 'EN EL DINERO EN PANAMÁ' },
  eliminado: { label: 'ELIMINADO', color: '#71717a', parpadea: false, pill: 'PANAMÁ · ASÍ LE FUE A JOE' },
  campeon: { label: 'CAMPEÓN', color: '#a78bfa', parpadea: true, pill: '¡JOE CAMPEÓN EN PANAMÁ!' },
}

export const PANAMA = {
  evento: 'Mini Main #1',
  dia: 'Flight A',
  buyIn: '$500 · NLH',
  stack: '',
  field: '',
  puesto: '',
  premio: '',
  /** Arranque del Mini Main · Flight A, con el huso de Panamá (UTC−5, sin horario de verano). */
  inicio: '2026-11-05T11:00:00-05:00',
  inicioLabel: 'el Mini Main · Flight A · 5 nov, 11:00 (hora de Panamá)',
  serie: 'WSOP Circuit',
  sede: 'Sortis Hotel, Spa & Casino',
  ciudad: 'Ciudad de Panamá',
  fechas: '5–15 nov 2026',
  torneoProximo: 'WSOPC Event #1 · $500 NLH Mini Main Event',
  anillo: { src: '/panama/wsop-anillo.webp', pie: '12 ANILLOS · MAIN EVENT $500K GTD' },
  flyer: { src: '/panama/flyer-wsopc-panama.webp', alt: 'WSOP Circuit Panama City · 5–15 nov 2026' },
  /** Fotos de "Desde la mesa". Vacío = el bloque no se muestra hasta que lleguen. */
  fotos: [] as { src: string; alt: string; ancho: number; alto: number }[],
}
