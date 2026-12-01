
import slide1 from '../assets/slide1.png'
import slide2 from '../assets/slide2.png'
import slide3 from '../assets/slide3.png'
import slide4 from '../assets/slide4.png'



export default function Hero(){
    return(

        <section id="inicio" className="relative h-[70vh] min-h-96 overflow-hidden bg-cafe text-white" 
    aria-roledescription="carrusel" aria-label="Fotos de nuestra panaderia">

   
    <div className="slide absolute inset-0 bg-cover bg-center transition-opacity duration-1000 opacity-100"
        style={{ backgroundImage: `url(${slide1})` }}></div>

    <div className="slide absolute inset-0 bg-cover bg-center transition-opacity duration-1000 opacity-0"
          style={{ backgroundImage: `url(${slide2})` }}></div>

    <div className="slide absolute inset-0 bg-cover bg-center transition-opacity duration-1000 opacity-0"
        style={{ backgroundImage: `url(${slide3})` }}></div>

    <div className="slide absolute inset-0 bg-cover bg-center transition-opacity duration-1000 opacity-0"
        style={{ backgroundImage: `url(${slide4})` }}></div>
    
    <div className="absolute inset-0 bg-cafe/50"></div>
    
     <div className="relative z-10 max-w-6xl mx-auto px-4 h-full flex flex-col justify-center">
        <h1 className="font-display text-3xl md:text-5xl font-extrabold leading-tight max-w-2xl">Pan hecho artesanalmente</h1>
        <p className="mt-4 text-lg text-white/70 max-w-md">Panadería, Repostería y Bocadillos horneados cada día</p>
        <a href="#productos" className="inline-block self-start mt-8 bg-arena text-cafe font-bold px-6 py-3 rounded-full hover:bg-naranja">Ver Productos</a>
    </div>

    </section>

    )

}