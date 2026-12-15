'use client'

import { Play } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

import { cn } from '@/lib/utils'

/** Un video de R2 con su póster. Lo usan Time Bank y la sección del torneo. */
export type VideoGrilla = {
  titulo: string
  src: string
  poster: string
  /** Duración en segundos, para el badge de la tarjeta. */
  seg: number
  /** Proporción real del archivo: los verticales usan tarjeta 9:16. */
  vertical?: boolean
}

function duracion(seg: number): string {
  const m = Math.floor(seg / 60)
  const s = Math.round(seg % 60)
  return `${m}:${String(s).padStart(2, '0')}`
}

/** Tarjeta con póster, título y duración. No baja el video hasta que se abre. */
function Tarjeta({ video, accion, onAbrir }: { video: VideoGrilla; accion: string; onAbrir: (v: VideoGrilla) => void }) {
  return (
    <button
      type="button"
      onClick={() => onAbrir(video)}
      className={cn(
        'group relative w-full overflow-hidden rounded-2xl border border-line bg-surface text-left transition-[transform,border-color] duration-300 hover:-translate-y-1.5 hover:border-violet focus-visible:-translate-y-1.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet motion-reduce:transition-none',
        video.vertical ? 'aspect-[9/16]' : 'aspect-video',
      )}
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- póster remoto de R2, ya comprimido */}
      <img
        src={video.poster}
        alt=""
        loading="lazy"
        className="absolute inset-0 size-full object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none"
      />
      <span className="absolute inset-0 bg-gradient-to-b from-transparent from-50% to-canvas/90" />
      <span className="absolute right-3 top-3 rounded-full bg-canvas/70 px-2.5 py-1 text-xs font-bold tabular-nums">
        {duracion(video.seg)}
      </span>
      <span className="absolute inset-x-4 bottom-4 grid justify-items-start gap-2">
        <span className="grid size-11 place-items-center rounded-full bg-violet text-fg transition-transform duration-300 group-hover:scale-110 motion-reduce:transition-none">
          <Play aria-hidden className="ml-0.5 size-[18px] fill-current" />
        </span>
        <span className="text-[17px] font-bold leading-[1.25]">{video.titulo}</span>
      </span>
      <span className="sr-only">
        {accion}: {video.titulo}
      </span>
    </button>
  )
}

/** Visor con <dialog>: reproduce con sonido y controles; Esc o clic fuera lo cierran. */
function Visor({ video, onCerrar }: { video: VideoGrilla | null; onCerrar: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const d = ref.current
    if (!d) return
    if (video && !d.open) d.showModal()
    if (!video && d.open) d.close()
  }, [video])

  return (
    <dialog
      ref={ref}
      onClose={onCerrar}
      onClick={(e) => e.target === e.currentTarget && onCerrar()}
      aria-label={video?.titulo}
      className="m-auto max-h-[92vh] max-w-[min(92vw,960px)] overflow-hidden rounded-2xl border border-line bg-black p-0 text-fg backdrop:bg-canvas/85 backdrop:backdrop-blur-sm"
    >
      {video ? (
        <div className="relative">
          <video
            key={video.src}
            src={video.src}
            poster={video.poster}
            controls
            autoPlay
            playsInline
            className="max-h-[92vh] w-auto max-w-full bg-black"
          />
          <button
            type="button"
            onClick={onCerrar}
            aria-label="Cerrar"
            className="absolute right-3 top-3 grid size-10 place-items-center rounded-full bg-canvas/80 text-xl leading-none hover:bg-canvas"
          >
            ×
          </button>
        </div>
      ) : null}
    </dialog>
  )
}

/**
 * Cuadrícula de videos con visor. `accion` es lo que lee el lector de pantalla
 * en cada tarjeta ("Ver reflexión", "Ver video"…).
 */
export function GrillaVideos({ videos, accion = 'Ver video' }: { videos: VideoGrilla[]; accion?: string }) {
  const [abierto, setAbierto] = useState<VideoGrilla | null>(null)
  if (videos.length === 0) return null

  return (
    <>
      <ul className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,260px),1fr))] items-start gap-5">
        {videos.map((v) => (
          <li key={v.src}>
            <Tarjeta video={v} accion={accion} onAbrir={setAbierto} />
          </li>
        ))}
      </ul>
      <Visor video={abierto} onCerrar={() => setAbierto(null)} />
    </>
  )
}
