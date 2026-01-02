import Image from "next/image";
import { HeroCanvas } from "@/components/3d/HeroCanvas";
import { InfoCard } from "@/components/ui/InfoCard";
import { CSSCylinder } from "@/components/ui/CSSCylinder";

export default function Home() {
  return (
    <div className="relative bg-black">
      {/* Canvas 3D fijo en el fondo */}
      <HeroCanvas />
      
      {/* Cilindro CSS */}
      <CSSCylinder />

      {/* Contenedor de scroll con secciones */}
      <div id="scroll-container" className="relative h-[600vh] md:h-[800vh] z-30">
        
        {/* Hero inicial - Trigger para revelación */}
        <section id="reveal-trigger" className="relative h-screen flex flex-col items-center justify-center px-4 md:px-6 pointer-events-none z-30">
          {/* Logo Arivia para fondo negro */}
          <div className="mb-8 md:mb-12 animate-fade-in relative">
            <Image
              src="/images/arivia_logo.webp"
              alt="Arivia Logo"
              width={400}
              height={120}
              priority
              className="w-auto h-20 md:h-28 lg:h-32 drop-shadow-2xl relative z-10"
            />
          </div>
          
          {/* Título SEO optimizado - APARECE INMEDIATAMENTE */}
          <div className="text-center max-w-6xl space-y-3 md:space-y-6 animate-fade-in px-4" style={{ animationDelay: '0.3s' }}>
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white leading-tight tracking-tight drop-shadow-2xl" style={{ textShadow: '0 4px 20px rgba(0,0,0,0.6)' }}>
              Katun Arivia
            </h1>
            <h2 className="text-2xl md:text-4xl lg:text-5xl font-bold text-white leading-tight tracking-tight drop-shadow-2xl" style={{ textShadow: '0 4px 20px rgba(0,0,0,0.6)' }}>
              La Nueva Era de Impresión <span className="relative inline-block">
                <span className="absolute inset-0 bg-[#d7df23] -skew-x-12 -z-10"></span>
                <span className="relative px-3 md:px-4">Multifuncional</span>
              </span> Rentable
            </h2>
            <p className="text-base md:text-lg lg:text-xl text-white/95 max-w-3xl mx-auto font-light leading-relaxed pt-3 md:pt-6 drop-shadow-lg" style={{ textShadow: '0 2px 10px rgba(0,0,0,0.5)' }}>
              No estamos reinventando la industria, solo la hacemos más rentable, confiable y accesible para tu negocio.
            </p>
          </div>
          
          {/* Scroll Indicator ultra minimalista */}
          <div className="absolute bottom-8 md:bottom-12 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce opacity-80 hover:opacity-100 transition-opacity">
            <div className="w-0.5 h-12 md:h-16 bg-gradient-to-b from-white to-white/30 rounded-full drop-shadow-lg"></div>
            <p className="text-white/90 text-[10px] md:text-xs font-medium tracking-[0.25em] uppercase drop-shadow-md">
              Scroll
            </p>
          </div>
        </section>

        {/* Espacio para la revelación del plano y transición */}
        <div className="h-[50vh] md:h-[150vh]"></div>

        {/* Escalón 1 - Propuesta de Valor: Rentabilidad */}
        <InfoCard
          step={1}
          position="left"
          title="Maximiza tu Rentabilidad con el Mejor TCO del Mercado"
          description="Mayor margen de beneficio con plazos de hasta 36 meses. Tecnología LED avanzada que ofrece calidad superior, mayor vida útil y menor consumo energético frente al láser tradicional. Respaldado con 3 años de garantía."
        />

        {/* Escalón 2 - Tecnología y Rendimiento */}
        <InfoCard
          step={2}
          position="right"
          title="Tecnología y Rendimiento sin Compromisos"
          description="Escaneo de hasta 270 ipm, resolución 1200 x 2400 dpi y alimentadores de un solo paso incluidos. Imprime sobre adhesivos, etiquetas y banners con versatilidad total para medios especiales."
        />

        {/* Escalón 3 - Portafolio A3 */}
        <InfoCard
          step={3}
          position="left"
          title="11 Modelos A3 Diseñados para Cada Necesidad"
          description="Serie Color (C2125 hasta C4165) y Serie Monocromática (M2125 hasta M4155). Equipos robustos de piso diseñados para alto volumen. Soporte de papel hasta 300 gr y sistemas avanzados de reciclado de tóner integrados."
        />

        {/* Escalón 4 - Software y Ecosistema */}
        <InfoCard
          step={4}
          position="right"
          title="KDFM: Software Incluido Gratis por 3 Años"
          description="Licencia KDFM completa con cada equipo Arivia. Gestión digital total con Partner Portal y e-commerce integrado. Previsión extensa de partes y consumibles para operación continua sin interrupciones."
        />

        {/* Escalón 5 - Soporte Partner */}
        <InfoCard
          step={5}
          position="left"
          title="Más que una Impresora, un Socio Estratégico"
          description="Reemplazos completos (Assy's) para continuidad operativa. Disponibilidad total de consumibles y repuestos. Acceso exclusivo a Partner Portal para pedidos rápidos y gestión eficiente de tu flota."
        />

        {/* Sección final - CTA */}
        <section className="relative h-screen flex items-center justify-center px-4 md:px-6">
          <div className="text-center max-w-4xl pointer-events-auto space-y-6 md:space-y-8">
            <h2 className="text-2xl md:text-4xl lg:text-5xl font-bold text-white leading-tight tracking-tight drop-shadow-2xl" style={{ textShadow: '0 4px 20px rgba(0,0,0,0.6)' }}>
              ¿Listo para maximizar tu <span className="relative inline-block">
                <span className="absolute inset-0 bg-[#d7df23] -z-10 transform rotate-1"></span>
                <span className="relative px-2">rentabilidad</span>
              </span>?
            </h2>
            <p className="text-lg md:text-xl text-white/95 font-light drop-shadow-lg" style={{ textShadow: '0 2px 10px rgba(0,0,0,0.5)' }}>
              Descubre cómo Katun Arivia puede transformar tu operación de impresión
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4 md:pt-6">
              <button className="group relative px-8 py-4 md:px-10 md:py-5 bg-white text-black font-bold text-base md:text-lg rounded-2xl overflow-hidden transition-all duration-500 hover:scale-105 hover:shadow-2xl">
                <span className="relative z-10">Descarga el Catálogo</span>
                <div className="absolute inset-0 bg-[#d7df23] transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500"></div>
              </button>
              <button className="px-8 py-4 md:px-10 md:py-5 border-2 border-white text-white font-bold text-base md:text-lg rounded-2xl hover:bg-white hover:text-black transition-all duration-300 drop-shadow-lg">
                Solicita Consultoría TCO
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
