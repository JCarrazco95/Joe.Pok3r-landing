import { Revelar } from '@/components/ui/reveal'
import { Seccion, TituloSeccion } from '@/components/ui/section'
import { GrillaVideos } from '@/components/ui/videos'
import { videosTimeBank } from '@/lib/time-bank'

/** TIME BANK: las reflexiones de Joe.Pok3r, en cuadrícula con visor. */
export function TimeBank() {
  if (videosTimeBank.length === 0) return null

  return (
    <Seccion id="time-bank">
      <Revelar>
        <TituloSeccion eyebrow="02 · Reflexiones">Time Bank</TituloSeccion>
        <GrillaVideos videos={videosTimeBank} accion="Ver reflexión" />
      </Revelar>
    </Seccion>
  )
}
