import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

function App() {
  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      {/* NAVBAR */}
      <nav className="border-b border-zinc-800 px-6 py-4 flex items-center justify-between">
        <h1 className="text-xl font-bold tracking-tight">🎬 CineSpoilerS</h1>
        <div className="flex gap-3">
          <Button variant="ghost">Catálogo</Button>
          <Button variant="ghost">Mi Carrito</Button>
          <Button>Iniciar Sesión</Button>
        </div>
      </nav>

      {/* HERO */}
      <section className="flex flex-col items-center justify-center text-center px-6 py-24 gap-6">
        <Badge variant="secondary">🎟️ Compra tus tickets online</Badge>
        <h2 className="text-6xl font-extrabold tracking-tight max-w-3xl leading-tight">
          El cine que spoilea <span className="text-red-500">todo</span>
        </h2>
        <p className="text-zinc-400 text-lg max-w-xl">
          Descubre, explora y compra tickets para los mejores estrenos. Sin filas, sin drama.
        </p>
        <div className="flex gap-4 mt-2">
          <Button size="lg">Ver Catálogo</Button>
          <Button size="lg" variant="outline">Saber más</Button>
        </div>
      </section>

      {/* CARDS PLACEHOLDER */}
      <section className="px-6 pb-16">
        <h3 className="text-2xl font-bold mb-6">En cartelera</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[1,2,3,4].map((i) => (
            <div key={i} className="bg-zinc-900 rounded-xl h-64 flex items-end p-4 border border-zinc-800 hover:border-zinc-600 transition-colors cursor-pointer">
              <div>
                <p className="font-semibold">Película {i}</p>
                <p className="text-zinc-400 text-sm">Acción • 2h 15m</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

export default App