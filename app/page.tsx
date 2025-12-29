import Image from "next/image";
import { HeroCanvas } from "@/components/3d/HeroCanvas";
import { InfoCard } from "@/components/ui/InfoCard";
import { CSSCylinder } from "@/components/ui/CSSCylinder";

export default function Home() {
  return (
    <div className="relative bg-[#f5fff3]">
      {/* Canvas 3D fijo en el fondo */}
      <HeroCanvas />
      
      {/* Cilindro CSS */}
      <CSSCylinder />

      {/* Contenedor de scroll con secciones */}
      <div id="scroll-container" className="relative h-[600vh] md:h-[800vh] z-30">
        
        {/* Hero inicial - Trigger para revelación */}
        <section id="reveal-trigger" className="relative h-screen flex flex-col items-center justify-center px-4 md:px-6 pointer-events-none z-30">
          {/* Logo Arivia con efecto invertido para fondo claro */}
          <div className="mb-12 md:mb-16 animate-fade-in relative">
            <div className="absolute inset-0 bg-[#1e3052] rounded-3xl blur-3xl opacity-30 scale-110"></div>
            <Image
              src="/images/arivia_logo.webp"
              alt="Arivia Logo"
              width={400}
              height={120}
              priority
              className="w-auto h-20 md:h-28 lg:h-40 drop-shadow-2xl relative z-10 invert brightness-0"
            />
          </div>
          
          {/* Título minimalista con jerarquía clara - APARECE INMEDIATAMENTE */}
          <div className="text-center max-w-5xl space-y-4 md:space-y-8 animate-fade-in" style={{ animationDelay: '0.3s' }}>
            <h1 className="text-4xl md:text-6xl lg:text-8xl font-bold text-white leading-[0.95] tracking-tighter drop-shadow-2xl" style={{ textShadow: '0 4px 20px rgba(0,0,0,0.4)' }}>
              La Nueva Era
            </h1>
            <h2 className="text-3xl md:text-5xl lg:text-7xl font-bold leading-[0.95] tracking-tighter drop-shadow-2xl" style={{ textShadow: '0 4px 20px rgba(0,0,0,0.4)' }}>
              de <span className="text-white relative inline-block">
                <span className="absolute inset-0 bg-[#d7df23] -skew-x-12 -z-10"></span>
                <span className="relative px-4">Impresión</span>
              </span>
            </h2>
            <p className="text-lg md:text-xl lg:text-3xl text-white/90 max-w-3xl mx-auto font-light leading-relaxed pt-4 md:pt-8 drop-shadow-lg" style={{ textShadow: '0 2px 10px rgba(0,0,0,0.3)' }}>
              Tecnología que transforma tu operación
            </p>
          </div>
          
          {/* Scroll Indicator ultra minimalista */}
          <div className="absolute bottom-12 md:bottom-16 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-3 animate-bounce">
            <div className="w-0.5 h-16 md:h-20 bg-white rounded-full drop-shadow-lg"></div>
            <p className="text-white text-xs font-medium tracking-[0.3em] uppercase drop-shadow-md">
              Scroll
            </p>
          </div>
        </section>

        {/* Espacio para la revelación del plano y transición */}
        <div className="h-[50vh] md:h-[150vh]"></div>

        {/* Escalón 1 - Hardware */}
        <InfoCard
          step={1}
          position="left"
          title="Hardware de Vanguardia"
          description="Tecnología de impresión de última generación diseñada para ofrecer la máxima calidad, velocidad y eficiencia en cada trabajo."
        />

        {/* Escalón 2 - KDFM */}
        <InfoCard
          step={2}
          position="right"
          title="KDFM Integrado"
          description="Sistema inteligente de gestión de flota con monitoreo en tiempo real, análisis predictivo y optimización automática de recursos."
        />

        {/* Escalón 3 - Conectividad */}
        <InfoCard
          step={3}
          position="left"
          title="Conectividad Total"
          description="Integración perfecta con tus sistemas existentes. Cloud-ready, API abierta y compatibilidad con todos los estándares de la industria."
        />

        {/* Escalón 4 - Sostenibilidad */}
        <InfoCard
          step={4}
          position="right"
          title="Sostenibilidad"
          description="Diseñado con el medio ambiente en mente. Reducción de consumo energético hasta 40% y ciclo de vida extendido de componentes."
        />

        {/* Escalón 5 - Soporte */}
        <InfoCard
          step={5}
          position="left"
          title="Soporte 24/7"
          description="Asistencia técnica continua con respuesta inmediata. Equipo especializado disponible en cualquier momento para garantizar tu operación."
        />

        {/* Sección final - CTA */}
        <section className="relative h-screen flex items-center justify-center px-4 md:px-6">
          <div className="text-center max-w-4xl pointer-events-auto space-y-8 md:space-y-12">
            <h2 className="text-3xl md:text-5xl lg:text-7xl font-bold text-white leading-tight tracking-tight drop-shadow-2xl" style={{ textShadow: '0 4px 20px rgba(0,0,0,0.4)' }}>
              ¿Listo para <br/>transformar tu <span className="relative inline-block">
                <span className="absolute inset-0 bg-[#d7df23] -z-10 transform rotate-1"></span>
                <span className="relative">operación</span>
              </span>?
            </h2>
            <div className="flex flex-col sm:flex-row gap-4 md:gap-6 justify-center pt-4 md:pt-8">
              <button className="group relative px-8 py-4 md:px-12 md:py-6 bg-white text-[#1e3052] font-bold text-lg md:text-xl rounded-2xl overflow-hidden transition-all duration-500 hover:scale-105 hover:shadow-2xl">
                <span className="relative z-10">Solicitar Demo</span>
                <div className="absolute inset-0 bg-[#d7df23] transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500"></div>
              </button>
              <button className="px-8 py-4 md:px-12 md:py-6 border-2 border-white text-white font-bold text-lg md:text-xl rounded-2xl hover:bg-white hover:text-[#1e3052] transition-all duration-300">
                Contactar
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
