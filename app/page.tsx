import { ProveedorEnVivo } from '@/components/directo/proveedor'
import { EnVivo } from '@/components/en-vivo'
import { Hero } from '@/components/sections/hero'
import { Marquesina } from '@/components/sections/marquesina'
import { Circuito } from '@/components/sections/circuito'
import { Contacto } from '@/components/sections/contacto'
import { Galeria } from '@/components/sections/galeria'
import { Historia } from '@/components/sections/historia'
import { Nav } from '@/components/sections/nav'
import { Panama } from '@/components/sections/panama'
import { Numeros } from '@/components/sections/numeros'
import { Pie } from '@/components/sections/pie'
import { Redes } from '@/components/sections/redes'
import { ReelsSeccion } from '@/components/sections/reels'
import { Resultados } from '@/components/sections/resultados'
import { TimeBank } from '@/components/sections/time-bank'
import { Vegas } from '@/components/sections/vegas'
import { modoVegas } from '@/lib/vegas'
import { TuMano } from '@/components/sections/tu-mano'
import { estadoManual } from '@/lib/directo'
import { KICK_CHANNEL_SLUG, SITE_URL } from '@/lib/env'
import { enVivo, enlaces, joe, modoPanama } from '@/lib/joe-poker'

/**
 * ISR: la página se regenera cada 30 min para refrescar el feed social. Debe ser
 * un literal y coincidir con `REVALIDAR_SEG` de `lib/social/config.ts`.
 */
export const revalidate = 1800

/** Datos estructurados para Google y para las tarjetas enriquecidas. */
const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: joe.nombre,
  alternateName: joe.alias,
  jobTitle: joe.rol,
  description: joe.bio,
  image: `${SITE_URL}/avatar.webp`,
  url: SITE_URL,
  nationality: joe.ubicacion,
  sameAs: enlaces.flatMap((e) => (e.url ? [e.url] : [])),
}

export default function JoePokerPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Nav />

      <ProveedorEnVivo inicial={estadoManual(enVivo, KICK_CHANNEL_SLUG)}>
        <main id="contenido" className="relative overflow-x-clip">
          {/* Aviso de directo: superpuesto bajo la nav fija. El HTML trae solo el
              interruptor manual; el navegador lo corrige con Kick (/api/en-vivo). */}
          <EnVivo />
  
          {/* Orden: Hero → Las Vegas (antes Panamá) → Redes → Time Bank (sólo con videos) → Reels → Galería → Resultados →
              Circuito → Tu mano → Historia → En números → Contacto. (Reels subió de la
              v1.3, que lo tenía antes de Contacto.) La marquesina roja cuelga
              del hero. */}
          <Hero />
          <Marquesina />
          {modoVegas ? <Vegas /> : modoPanama ? <Panama /> : null}
          <Redes />
          <TimeBank />
          <ReelsSeccion />
          <Galeria />
          <Resultados />
          <Circuito />
          <TuMano />
          <Historia />
          <Numeros />
          <Contacto />
        </main>
      </ProveedorEnVivo>

      <Pie />
    </>
  )
}
