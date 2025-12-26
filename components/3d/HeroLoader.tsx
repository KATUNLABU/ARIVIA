'use client'

export function HeroLoader() {
  return (
    <div className="absolute inset-0 flex items-center justify-center bg-[#1e3052]">
      <div className="flex flex-col items-center gap-4">
        {/* Spinner animado */}
        <div className="w-16 h-16 border-4 border-[#007aac] border-t-[#d7df23] rounded-full animate-spin"></div>
        
        {/* Texto de carga */}
        <p className="text-white text-lg font-medium animate-pulse">
          Cargando experiencia 3D...
        </p>
      </div>
    </div>
  )
}
