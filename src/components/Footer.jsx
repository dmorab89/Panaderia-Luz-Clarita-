
import logo from '../assets/lgr.png'

export default function Footer() {
    return(
        <footer className="bg-cafe text-arena">
        <div className="max-w-6xl mx-auto px-4 py-12 grid gap-8 sm:grid-cols-3">
            <div>
                <img src={logo} alt="Luz Clarita" className="h-20 w-25"/>
                <p className="mt-2 text-sm max-w-xs text-arena/70">Pan artesanal, sin preservantes, horneado cada día</p>
            </div>

            <div>
                <p className="font-bold text-white mb-3">Explora</p>
                <ul className="space-y-2 text-sm">
                    <li><a href="#productos" className="hover:text-naranja">Productos</a></li>
                    <li><a href="#diferencias" className="hover:text-naranja">Por qué elegirnos</a></li>
                    <li><a target="_blank" href="https://maps.app.goo.gl/wXL9VoimXaWnMATJ6"  className="hover:text-naranja">Ubicación</a></li>
                    <li><a href="cancelar.html" className="hover:text-naranja">Cancelar una Compra</a></li>
                </ul>
            </div>

            <div>
                <p className="font-bold text-white mb-3">Contacto</p>
                <ul className="space-y-2 text-sm">
                    <li>San José, Desamparados</li>
                    <li>Lun a sáb, 6:00 a. m. a 6:00 p. m.<br/>Domingo: 6:00 a. m. a 5:00 p. m.</li>
                    <li><a href="https://wa.me/50671142542" target="_blank"  className="hover:text-naranja">WhatsApp: 71142542</a></li>
                </ul>
            </div>
        </div>
        <div className="border-t border-arena/20 text-center text-xs py-4">© 2026 Panadería Luz Clarita. Todos los derechos reservados.</div>  
    </footer>
    )
}

