import { resultados } from '@/lib/joe-poker'
import { VEGAS, VEGAS_ESTADOS, vegasEstado } from '@/lib/vegas'
import { cn } from '@/lib/utils'

export const ESTADO_VEGAS = VEGAS_ESTADOS[vegasEstado]

/** Dorado de Las Vegas: el acento de todo el modo. */
export const ORO = '#f5c451'

/** Sello del modo: ficha dorada con "LV". */
export function SelloVegas({ tam, className }: { tam: number; className?: string }) {
  return (
    <span
      aria-hidden
      style={{ width: tam, height: tam, fontSize: tam * 0.36, borderColor: ORO, color: ORO }}
      className={cn(
        'grid shrink-0 place-items-center rounded-full border-[3px] border-dashed bg-canvas font-display leading-none shadow-[0_0_24px_rgb(245_196_81/0.35)]',
        className,
      )}
    >
      LV
    </span>
  )
}

/** Cápsula con el estado de Joe en el torneo (JUGANDO, EN EL DINERO…). */
export function EstadoVegas({ className }: { className?: string }) {
  return (
    <span
      style={{ borderColor: ESTADO_VEGAS.color, color: ESTADO_VEGAS.color }}
      className={cn('flex items-center gap-2 rounded-full border text-[11px] font-bold tracking-[0.16em]', className)}
    >
      <i
        aria-hidden
        style={{ background: ESTADO_VEGAS.color }}
        className={cn('size-[7px] shrink-0 rounded-full', ESTADO_VEGAS.parpadea && 'motion-safe:animate-pulse')}
      />
      {ESTADO_VEGAS.label}
    </span>
  )
}

/** Brillo dorado y violeta extra en el fondo del hero. */
export function BrilloVegas() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_45%_55%_at_100%_0%,rgb(245_196_81/0.22),transparent_70%),radial-gradient(ellipse_35%_45%_at_70%_100%,rgb(139_92_246/0.22),transparent_70%)]"
    />
  )
}

/** Píldora "Jugando ahora en Las Vegas", encima del eyebrow del hero. Lleva a #vegas. */
export function PildoraVegas() {
  return (
    <a
      href="#vegas"
      className="hero-sube pointer-events-auto flex items-center gap-3 self-start rounded-full border border-fg/20 bg-canvas/70 py-[7px] pl-[7px] pr-[18px] text-xs font-bold tracking-[0.16em] text-fg backdrop-blur-[8px] transition-colors duration-200 [--i:0] hover:border-[#f5c451] hover:text-fg"
    >
      <SelloVegas tam={26} className="border-2" />
      <span>{ESTADO_VEGAS.pill}</span>
      <span aria-hidden style={{ color: ORO }}>
        →
      </span>
    </a>
  )
}

/** Línea "En Las Vegas" bajo el nombre, con la serie y el estado. */
export function LineaVegas() {
  // Torneo cerrado y con cobros: se cuenta lo que pasó, no el estado.
  const cobros = resultados.filter((r) => r.serie === VEGAS.serieResultados && r.premio).length
  const cerrado = (vegasEstado === 'eliminado' || vegasEstado === 'campeon') && cobros > 0
  return (
    <div className="hero-sube pointer-events-auto -mt-1.5 flex flex-wrap items-center gap-[clamp(18px,3vw,40px)] [--i:1]">
      <div className="flex items-center gap-4">
        <SelloVegas tam={54} />
        <span
          style={{ color: ORO }}
          className="pt-[0.06em] font-display text-[clamp(56px,7vw,112px)] leading-[0.85] [text-shadow:0_2px_24px_rgb(11_11_13/0.8)]"
        >
          En Las Vegas
        </span>
      </div>
      <div className="grid gap-2">
        <span className="text-xs font-bold tracking-[0.2em] text-fg-2 [text-shadow:0_1px_8px_#0b0b0d]">
          {VEGAS.serie.toUpperCase()} · {VEGAS.sede.toUpperCase()}
        </span>
        <span
          style={{ color: ESTADO_VEGAS.color }}
          className="font-display text-[clamp(40px,4vw,56px)] leading-[0.9]"
        >
          {cerrado ? `${cobros} ${cobros === 1 ? 'cobro' : 'cobros'}` : ESTADO_VEGAS.label}
        </span>
      </div>
    </div>
  )
}
