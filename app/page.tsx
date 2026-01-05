import { HeroCanvas } from "@/components/3d/HeroCanvas";
import { AnimatedText } from "@/components/ui/AnimatedText";
import { AnimatedDots } from "@/components/ui/AnimatedDots";
import { heroContent, valuePropositions, productSeries, technicalSpecs, partnerEcosystem, ctaSection } from "@/content/page-content";
import { COLORS, TEXT_SHADOWS, LAYOUT } from "@/lib/utils/constants";
import Image from "next/image";

export default function Home() {
  return (
    <div className="relative min-h-screen" style={{ background: COLORS.background }}>
      {/* Puntos animados en el fondo */}
      <AnimatedDots />
      
      {/* Canvas 3D fijo en el fondo */}
      <HeroCanvas />

      {/* Contenedor principal con scroll */}
      <div id="scroll-container" className="relative z-30" style={{ marginLeft: LAYOUT.horizontalMargin, marginRight: LAYOUT.horizontalMargin }}>
        {/* Hero Section */}
        <section className="min-h-screen flex flex-col items-center justify-center px-8 md:px-16 text-center">
          <AnimatedText 
            text={heroContent.title}
            className="text-6xl md:text-8xl lg:text-9xl font-bold mb-12 text-white"
            style={{ textShadow: TEXT_SHADOWS.strong }}
          />
          <AnimatedText 
            text={heroContent.subtitle}
            className="text-2xl md:text-3xl lg:text-4xl font-light mb-12 text-white/90 max-w-5xl"
            style={{ textShadow: TEXT_SHADOWS.light }}
          />
          <AnimatedText 
            text={heroContent.description}
            className="text-lg md:text-xl lg:text-2xl max-w-4xl text-white/80 font-light"
            style={{ textShadow: TEXT_SHADOWS.subtle }}
          />
        </section>

        {/* Logo Section */}
        <section className="min-h-[40vh] flex items-center justify-center px-8 md:px-16">
          <AnimatedText 
            text=""
            className="w-full max-w-2xl"
          >
            <Image 
              src="/images/arivia_logo.webp" 
              alt="Arivia Logo" 
              width={500} 
              height={200}
              className="w-full h-auto"
            />
          </AnimatedText>
        </section>

        {/* Value Propositions */}
        <section className="min-h-screen py-32 px-8 md:px-16 flex flex-col items-center justify-center">
          <AnimatedText 
            text="¿Por Qué Katun Arivia?"
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-center mb-24 text-white"
            style={{ textShadow: TEXT_SHADOWS.medium }}
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 max-w-7xl w-full">
            {valuePropositions.map((prop) => (
              <AnimatedText key={prop.id} text="" className="">
                <div className="bg-white/5 backdrop-blur-md rounded-lg p-12 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all duration-300 h-full">
                  <div className="text-5xl mb-8">{prop.icon}</div>
                  <h3 className="text-2xl font-semibold mb-6 text-white">{prop.title}</h3>
                  <p className="text-white/70 text-base leading-relaxed font-light">{prop.description}</p>
                </div>
              </AnimatedText>
            ))}
          </div>
        </section>

        {/* Product Series */}
        <section className="min-h-screen py-32 px-8 md:px-16 flex flex-col items-center justify-center">
          <AnimatedText 
            text="11 Modelos A3 para Cada Necesidad"
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-center mb-24 text-white"
            style={{ textShadow: TEXT_SHADOWS.medium }}
          />
          
          {/* Serie Color */}
          <div className="max-w-7xl w-full mb-24">
            <AnimatedText text="" className="">
              <h3 className="text-3xl md:text-4xl font-semibold mb-12 text-center text-white">{productSeries.color.name}</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-5">
                {productSeries.color.models.map((model) => (
                  <div key={model.model} className="bg-white/5 backdrop-blur-md border border-white/10 rounded-lg p-8 text-white text-center hover:bg-white/10 hover:border-white/20 transition-all duration-300">
                    <div className="text-2xl font-semibold mb-3">{model.model}</div>
                    <div className="text-sm text-white/70">{model.speed}</div>
                  </div>
                ))}
              </div>
            </AnimatedText>
          </div>

          {/* Serie Monocromática */}
          <div className="max-w-7xl w-full">
            <AnimatedText text="" className="">
              <h3 className="text-3xl md:text-4xl font-semibold mb-12 text-center text-white">{productSeries.monochrome.name}</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5">
                {productSeries.monochrome.models.map((model) => (
                  <div key={model.model} className="bg-white/5 backdrop-blur-md border border-white/10 rounded-lg p-8 text-white text-center hover:bg-white/10 hover:border-white/20 transition-all duration-300">
                    <div className="text-2xl font-semibold mb-3">{model.model}</div>
                    <div className="text-sm text-white/70">{model.speed}</div>
                  </div>
                ))}
              </div>
            </AnimatedText>
          </div>
        </section>

        {/* Technical Specs */}
        <section className="min-h-screen py-32 px-8 md:px-16 flex flex-col items-center justify-center">
          <AnimatedText 
            text={technicalSpecs.title}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-center mb-24 text-white max-w-5xl"
            style={{ textShadow: TEXT_SHADOWS.medium }}
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-6xl w-full">
            {technicalSpecs.features.map((feature, index) => (
              <AnimatedText key={index} text="" className="">
                <div className="bg-white/5 backdrop-blur-md rounded-lg p-10 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all duration-300 h-full">
                  <h4 className="text-2xl font-semibold mb-5 text-white">{feature.name}</h4>
                  <p className="text-white/70 text-base mb-4 font-light leading-relaxed">{feature.description}</p>
                  <p className="text-sm text-white/60 font-light">{feature.benefit}</p>
                </div>
              </AnimatedText>
            ))}
          </div>
        </section>

        {/* Partner Ecosystem */}
        <section className="min-h-screen py-32 px-8 md:px-16 flex flex-col items-center justify-center">
          <AnimatedText 
            text={partnerEcosystem.title}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-center mb-24 text-white max-w-5xl"
            style={{ textShadow: TEXT_SHADOWS.medium }}
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-7xl w-full">
            {partnerEcosystem.benefits.map((benefit, index) => (
              <AnimatedText key={index} text="" className="">
                <div className="bg-white/5 backdrop-blur-md rounded-lg p-10 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all duration-300 h-full">
                  <h4 className="text-2xl font-semibold mb-5 text-white">{benefit.name}</h4>
                  <p className="mb-5 text-white/70 text-base font-light leading-relaxed">{benefit.description}</p>
                  <p className="text-sm text-white/60 font-light italic">{benefit.value}</p>
                </div>
              </AnimatedText>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className="min-h-screen flex flex-col items-center justify-center px-8 md:px-16 text-center">
          <AnimatedText 
            text={ctaSection.title}
            className="text-4xl md:text-5xl lg:text-6xl font-bold mb-10 text-white max-w-5xl"
            style={{ textShadow: TEXT_SHADOWS.medium }}
          />
          <AnimatedText 
            text={ctaSection.subtitle}
            className="text-xl md:text-2xl mb-20 text-white/80 max-w-4xl font-light"
            style={{ textShadow: TEXT_SHADOWS.light }}
          />
          <AnimatedText text="" className="flex flex-col md:flex-row gap-6">
            <button className="px-20 py-7 bg-gradient-to-r from-[#1494c7] to-[#00a87e] hover:from-[#00a87e] hover:to-[#74ba6b] text-white text-xl font-semibold rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 border-2 border-white/20 min-w-[280px]">
              {ctaSection.buttons.primary.text}
            </button>
            <button className="px-20 py-7 bg-white hover:bg-white/90 text-gray-900 text-xl font-semibold rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 border-2 border-white/40 min-w-[280px]">
              {ctaSection.buttons.secondary.text}
            </button>
          </AnimatedText>
        </section>
      </div>
    </div>
  );
}
