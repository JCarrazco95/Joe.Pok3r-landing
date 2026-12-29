import type { VideoGrilla } from '@/components/ui/videos'

import { MEDIA_URL } from './medios'

/**
 * TIME BANK: las reflexiones de Joe.Pok3r. Sólo van aquí esos videos; los del
 * torneo viven en `reels` (lib/joe-poker.ts).
 *
 * Los archivos se suben a R2 en la carpeta `web/time-bank/` (ver `npm run medios`)
 * y se agregan a `videosTimeBank`, el más nuevo primero. Mientras la lista esté
 * vacía, la sección y su enlace en la nav no se muestran.
 */
export type VideoTimeBank = VideoGrilla & {
  /** Fecha de publicación (AAAA-MM-DD), si se conoce. */
  fecha?: string
}

/** Ruta de un archivo de Time Bank en R2: `timeBank('mi-video.mp4')`. */
export const timeBank = (archivo: string) => `${MEDIA_URL}/web/time-bank/${archivo}`

export const videosTimeBank: VideoTimeBank[] = [
  {
    titulo: 'Suerte o habilidad',
    src: timeBank('suerte-o-habilidad.mp4'),
    poster: timeBank('suerte-o-habilidad.jpg'),
    seg: 157,
    vertical: true,
  },
  {
    titulo: 'Panamá · Parte 1',
    src: timeBank('panama-1.mp4'),
    poster: timeBank('panama-1.jpg'),
    seg: 147,
    vertical: true,
  },
  {
    titulo: 'Panamá · Parte 2',
    src: timeBank('panama-2.mp4'),
    poster: timeBank('panama-2.jpg'),
    seg: 133,
    vertical: true,
  },
  {
    titulo: 'El póker, como la vida',
    src: timeBank('poker-vida.mp4'),
    poster: timeBank('poker-vida.jpg'),
    seg: 60,
    vertical: true,
  },
]

export const hayTimeBank = videosTimeBank.length > 0

/**
 * Número de sección para los eyebrows ("03 · Galería"). Time Bank es la 02 sólo
 * cuando existe; sin él, las demás no dejan un hueco en la numeración.
 * `base` es el número que lleva la sección cuando Time Bank no está.
 */
export const numSeccion = (base: number) => String(base + (hayTimeBank ? 1 : 0)).padStart(2, '0')
