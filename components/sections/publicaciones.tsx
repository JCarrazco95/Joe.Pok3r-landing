import { Muro } from '@/components/feed/muro'
import { Eyebrow } from '@/components/ui/eyebrow'
import { obtenerFeed } from '@/lib/social'

/**
 * "Lo último": las publicaciones de sus redes, dentro de #redes. Se resuelve en
 * el servidor y la página se regenera cada 30 min (ISR), así que lo nuevo entra
 * solo. Instagram se llena automáticamente con INSTAGRAM_AUTO=true y su token
 * (ver .env.example); mientras tanto salen las curadas de lib/social/manual.ts.
 */
export async function Publicaciones() {
  const { posts, fuentes } = await obtenerFeed()

  return (
    <div id="publicaciones" className="grid scroll-mt-[90px] gap-6">
      <Eyebrow>Lo último</Eyebrow>
      <Muro posts={posts} fuentes={fuentes} />
    </div>
  )
}
