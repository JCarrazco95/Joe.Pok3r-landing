import type { VideoGrilla } from '@/components/ui/videos'

import { MEDIA_URL } from './medios'

/**
 * Modo Las Vegas (WPT World Championship, Wynn Las Vegas, 27 nov – 21 dic 2026).
 * Reemplaza al modo Panamá: enlace en la nav, píldora y línea en el hero y la
 * sección #vegas, entre el hero y Redes.
 *
 * `vegasEstado` se cambia a mano (como `panamaEstado`): empujar el commit basta,
 * Vercel redespliega. Un campo vacío ('') sale como "—": todavía no hay dato,
 * nunca un cero ni un puesto inventado.
 */
export const modoVegas = true

export type VegasEstadoId = 'previa' | 'jugando' | 'itm' | 'eliminado' | 'campeon'

export const vegasEstado: VegasEstadoId = 'jugando'

export const VEGAS_ESTADOS: Record<VegasEstadoId, { label: string; color: string; parpadea: boolean; pill: string }> = {
  previa: { label: 'PREVIA', color: '#a1a1aa', parpadea: false, pill: 'RUMBO A LAS VEGAS · WPT WORLD CHAMPIONSHIP' },
  jugando: { label: 'JUGANDO', color: '#f5c451', parpadea: true, pill: 'JUGANDO AHORA EN LAS VEGAS · WPT' },
  itm: { label: 'EN EL DINERO', color: '#f5c451', parpadea: true, pill: 'EN EL DINERO EN LAS VEGAS' },
  eliminado: { label: 'ELIMINADO', color: '#71717a', parpadea: false, pill: 'LAS VEGAS · ASÍ LE FUE A JOE' },
  campeon: { label: 'CAMPEÓN', color: '#a78bfa', parpadea: true, pill: '¡JOE CAMPEÓN EN LAS VEGAS!' },
}

export const VEGAS = {
  serie: 'WPT World Championship',
  sede: 'Wynn Las Vegas',
  ciudad: 'Las Vegas',
  fechas: '27 nov – 21 dic 2026',
  /** El nombre con el que aparece en `resultados` (lib/joe-poker.ts). */
  serieResultados: 'WPT World Championship',
  /** Lo que Joe está jugando ahora. Vacío = "—" hasta que lo mande Joe. */
  evento: '',
  dia: 'Día 1',
  stack: '',
  puesto: '',
}

const vegas = (archivo: string) => `${MEDIA_URL}/web/vegas/${archivo}`

/** "Desde Las Vegas": videos del torneo, el más nuevo primero. */
export const videosVegas: VideoGrilla[] = [
  {
    titulo: 'Día 1 · Break del nivel 6',
    src: vegas('dia1-hablando1.mp4'),
    poster: vegas('dia1-hablando1.jpg'),
    seg: 68,
    vertical: true,
  },
]
