
import logo from '../assets/lgr.png'

export default function Header() {
    return(
        <header className="sticky top-0 z-30 bg-cafe text-white">
            <div className="max-w-6xl mx-auto px-4 py-2 flex items-center gap-4 justify-between">
                <a href="#inicio"><img src={logo} alt="Luz Clarita" className="h-20 w-25"/></a>

                <nav className="hidden md:flex gap-6 text-sm">
                <a href="#productos" className="hover:text-naranja">Productos</a>
                <a href="#diferencias" className="hover:text-naranja">Nosotros</a>
                <a href="#ubicacion" className="hover:text-naranja">Ubicación</a>
                </nav>

                <button id="abrirCarrito" aria-label="Abrir Carrito" className="relative p-2 rounded-full hover:text-naranja focus-visible:outline-2 focus-visible:outline-arena">
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8"><path stroke-linecap="round" stroke-linejoin="round" d="M3 3h2l.4 2M7 13h10l3-8H5.4M7 13L5.4 5M7 13l-2 4h12M9 21a1 1 0 100-2 1 1 0 000 2zm8 0a1 1 0 100-2 1 1 0 000 2z"/></svg>
                    <span id="contador" className="absolute -top-0.5 -right-0.5 min-w-5 h-5 px-1 rounded-full bg-arena text-cafe text-xs font-bold grid place-items-center">0</span>
                </button>
            </div>
        </header>

    )
}

