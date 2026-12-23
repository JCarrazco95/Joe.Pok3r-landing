import { Eyebrow } from '@/components/ui/eyebrow'
import { Revelar } from '@/components/ui/reveal'
import { GrillaVideos } from '@/components/ui/videos'
import { EstadoVegas, ORO, SelloVegas } from '@/components/vegas/vegas-ui'
import { fechaCorta, ordinal, resultadoVisible } from '@/lib/formato'
import { resultados } from '@/lib/joe-poker'
import { dato, totalUSD } from '@/lib/panama'
import { cn } from '@/lib/utils'
import { VEGAS, vegasEstado, videosVegas } from '@/lib/vegas'

/** Lo que Joe jugó en Las Vegas, del más reciente al más viejo (así ya viene `resultados`). */
const delTorneo = resultados.filter((r) => r.serie === VEGAS.serieResultados)

/** Con el torneo cerrado y resultados registrados, las cifras cuentan lo que pasó. */
const terminado = (vegasEstado === 'eliminado' || vegasEstado === 'campeon') && delTorneo.length > 0
const cobrados = delTorneo.flatMap((r) => (r.premio ? [r.premio] : []))
const mejor = delTorneo
  .filter((r) => r.puesto !== null)
  .sort((a, b) => (a.puesto as number) - (b.puesto as number))[0]
const total = totalUSD(cobrados)

/** Las cifras de la sección. Sin dato salen en gris, con "—". */
const CELDAS = terminado
  ? [
      { k: 'TORNEOS', v: String(delTorneo.length), sub: VEGAS.serie },
      { k: 'COBROS', v: String(cobrados.length), sub: `de ${delTorneo.length} torneos` },
      {
        k: 'MEJOR PUESTO',
        v: mejor ? ordinal(mejor.puesto as number) : '',
        sub: mejor ? `${mejor.torneo}${mejor.field ? ` · de ${mejor.field}` : ''}` : '',
      },
      { k: 'PREMIOS', v: total === null ? '' : `$${total.toLocaleString('en-US')}`, sub: 'USD · suma de los cobros' },
    ]
  : [
  { k: 'EVENTO', v: VEGAS.evento, sub: VEGAS.serie },
  { k: 'DÍA', v: VEGAS.dia, sub: VEGAS.sede },
  { k: 'STACK', v: VEGAS.stack, sub: 'Se actualiza en los breaks' },
  { k: 'PUESTO', v: VEGAS.puesto, sub: 'Al cierre del día' },
    ]

/**
 * Sección #vegas (modo Las Vegas): título con el sello, estado de Joe, cuatro
 * datos, los resultados que ya haya y los videos "Desde Las Vegas". Va entre el
 * hero y Redes, en el lugar que tenía Panamá.
 */
export function Vegas() {
  return (
    <section
      id="vegas"
      className="relative scroll-mt-[70px] overflow-hidden border-b border-line bg-[radial-gradient(ellipse_50%_60%_at_100%_0%,rgb(245_196_81/0.14),transparent_70%),radial-gradient(ellipse_45%_55%_at_0%_100%,rgb(139_92_246/0.16),transparent_70%)]"
    >
      <div className="mx-auto grid max-w-[1360px] gap-[clamp(48px,6vw,80px)] px-[clamp(20px,4vw,56px)] pb-[clamp(80px,9vw,130px)] pt-[clamp(110px,12vw,160px)]">
        <Revelar className="grid gap-[22px]">
          <div className="flex flex-wrap items-center gap-3.5">
            <Eyebrow className="tracking-[0.3em] text-[#f5c451]">
              {terminado ? `${VEGAS.ciudad} · Así le fue` : `En vivo · ${VEGAS.ciudad}`}
            </Eyebrow>
            <EstadoVegas className="px-3 py-1.5" />
          </div>
          <div className="flex flex-wrap items-center gap-[clamp(16px,2.4vw,32px)]">
            <SelloVegas tam={76} />
            <h2 className="pt-[0.06em] font-display text-[clamp(84px,11vw,176px)] font-normal uppercase leading-[0.82]">
              Las Vegas
            </h2>
          </div>
          <span className="text-base font-semibold text-fg-muted">
            {VEGAS.serie} · {VEGAS.sede} · {VEGAS.fechas}
          </span>
        </Revelar>

        <Revelar>
          <dl className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,220px),1fr))] gap-[clamp(24px,3vw,48px)]">
            {CELDAS.map((c) => (
              <div
                key={c.k}
                style={c.v ? { borderColor: ORO } : undefined}
                className={cn('grid content-start gap-2.5 border-t-2 pt-5', !c.v && 'border-line')}
              >
                <dt className="text-xs font-bold tracking-[0.2em] text-fg-dim">{c.k}</dt>
                <dd
                  className={cn(
                    'font-display text-[clamp(36px,3.4vw,48px)] leading-[0.95]',
                    c.v ? 'text-fg' : 'text-[#52525b]',
                  )}
                >
                  {dato(c.v)}
                </dd>
                <span className="text-sm text-fg-muted">{c.sub}</span>
              </div>
            ))}
          </dl>
        </Revelar>

        {delTorneo.length > 0 ? (
          <Revelar className="grid gap-5">
            <Eyebrow>Resultados en Las Vegas</Eyebrow>
            <ul className="grid rounded-3xl border border-line bg-surface px-[clamp(20px,3vw,36px)]">
              {delTorneo.map((r, i) => {
                const { principal, sinRegistrar } = resultadoVisible(r)
                return (
                  <li
                    key={`${r.fecha}-${r.torneo}`}
                    className={cn('grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 py-4', i > 0 && 'border-t border-line')}
                  >
                    <span className="grid gap-0.5">
                      <span className="text-[13px] font-semibold text-fg-dim">{fechaCorta(r.fecha)}</span>
                      <span className="font-bold">{r.torneo}</span>
                    </span>
                    <span className="grid justify-items-end gap-0.5 text-right">
                      <span
                        className={cn(
                          'font-display text-[clamp(32px,3.4vw,44px)] leading-none',
                          sinRegistrar ? 'text-fg-muted' : 'text-violet-soft',
                        )}
                      >
                        {sinRegistrar ? 'Sin registrar' : principal}
                      </span>
                      {r.premio ? <span className="text-[13px] text-rose">{r.premio}</span> : null}
                    </span>
                  </li>
                )
              })}
            </ul>
          </Revelar>
        ) : null}

        {videosVegas.length > 0 ? (
          <Revelar className="grid gap-5">
            <Eyebrow>Desde Las Vegas</Eyebrow>
            <GrillaVideos videos={videosVegas} />
          </Revelar>
        ) : null}
      </div>
    </section>
  )
}
