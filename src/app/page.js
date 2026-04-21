// Importa el componente Link de Next.js para navegación client-side
import Link from "next/link";

// Componente principal de la página de inicio
export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50">
      <section className="w-full bg-gradient-to-br from-blue-600 via-blue-500 to-cyan-500 py-32 px-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-cyan-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
        
        <div className="max-w-6xl mx-auto relative z-10 text-center">
          <div className="space-y-8 mb-12">
            <div className="inline-block bg-white/20 backdrop-blur-md px-6 py-3 rounded-full mb-6 border border-white/30">
              <span className="text-white font-semibold">🌊 Océano a tu mesa</span>
            </div>
            
            <h1 className="text-6xl md:text-7xl font-black text-white leading-tight">
              🐟 <span className="text-yellow-300">Atunes</span> <br className="hidden md:block" />
              <span className="bg-gradient-to-r from-white to-blue-100 bg-clip-text text-transparent">Premium</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto leading-relaxed font-light">
              Descubre la mejor selección de atunes frescos del mundo. De los océanos más puros directamente a tu mesa con garantía de calidad.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
            {/* Link al catálogo de atunes */}
            <Link 
              href="/atunes"
              className="group relative px-10 py-4 font-bold text-blue-600 bg-white rounded-xl shadow-2xl hover:shadow-3xl transition-all duration-300 transform hover:-translate-y-1 hover:scale-105 inline-block"
            >
              <span className="relative z-10">Ver Catálogo →</span>
              <div className="absolute inset-0 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </Link>
            
            {/* Link ancla que desplaza la página hasta la sección de características */}
            <Link 
              href="#caracteristicas"
              className="px-10 py-4 font-bold text-white bg-white/20 backdrop-blur-md rounded-xl border-2 border-white hover:bg-white/30 transition-all duration-300 transform hover:-translate-y-1 inline-block"
            >
              Conocer más ↓
            </Link>
          </div>
        </div>
      </section>

      <section id="caracteristicas" className="w-full py-20 px-6 bg-gradient-to-b from-white to-blue-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-5xl md:text-6xl font-black text-gray-900">
              ¿Por qué elegir <span className="text-blue-600">nuestros atunes</span>?
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">Calidad, frescura y confianza en cada pieza</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="group relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-400/10 to-cyan-400/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="relative z-10">
                <div className="text-6xl mb-6 transform group-hover:scale-110 transition-transform">🌊</div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Frescos del Océano</h3>
                <p className="text-gray-600 leading-relaxed">Capturados en los mejores caladeros mundiales con los más altos estándares de calidad y sostenibilidad.</p>
                <div className="mt-6 flex items-center gap-2 text-blue-600 font-semibold">
                  <span>Saber más</span> <span className="group-hover:translate-x-1 transition-transform">→</span>
                </div>
              </div>
            </div>

            <div className="group relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-yellow-400/10 to-orange-400/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="relative z-10">
                <div className="text-6xl mb-6 transform group-hover:scale-110 transition-transform">⚡</div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Entrega Rápida</h3>
                <p className="text-gray-600 leading-relaxed">Transporte refrigerado especializado que garantiza la máxima frescura desde el océano hasta tu puerta.</p>
                <div className="mt-6 flex items-center gap-2 text-blue-600 font-semibold">
                  <span>Saber más</span> <span className="group-hover:translate-x-1 transition-transform">→</span>
                </div>
              </div>
            </div>

            <div className="group relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-green-400/10 to-emerald-400/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="relative z-10">
                <div className="text-6xl mb-6 transform group-hover:scale-110 transition-transform">✅</div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Garantía de Calidad</h3>
                <p className="text-gray-600 leading-relaxed">Todas nuestras piezas cumplen con rigurosos controles de sanidad, inspección y certificaciones internacionales.</p>
                <div className="mt-6 flex items-center gap-2 text-blue-600 font-semibold">
                  <span>Saber más</span> <span className="group-hover:translate-x-1 transition-transform">→</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full py-16 px-6 bg-blue-600 text-white">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8 text-center">
          <div>
            <div className="text-5xl font-black mb-2">4</div>
            <p className="text-blue-100">Especies Disponibles</p>
          </div>
          <div>
            <div className="text-5xl font-black mb-2">150kg</div>
            <p className="text-blue-100">Peso Promedio</p>
          </div>
          <div>
            <div className="text-5xl font-black mb-2">100%</div>
            <p className="text-blue-100">Certificado</p>
          </div>
        </div>
      </section>

      <section className="w-full py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="relative bg-gradient-to-br from-blue-600 via-blue-500 to-cyan-600 rounded-3xl p-12 md:p-16 text-white shadow-2xl overflow-hidden">
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-0 right-0 w-64 h-64 bg-white rounded-full mix-blend-multiply filter blur-3xl"></div>
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-300 rounded-full mix-blend-multiply filter blur-3xl"></div>
            </div>
            
            <div className="relative z-10 text-center space-y-8">
              <h2 className="text-5xl md:text-6xl font-black leading-tight">
                ¿Listo para <span className="text-yellow-300">explorar</span>?
              </h2>
              <p className="text-xl text-blue-100 max-w-2xl mx-auto leading-relaxed">
                Navega por nuestro catálogo completo de atunes premium y descubre los mejores sabores del océano
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
                {/* Link al catálogo completo */}
                <Link 
                  href="/atunes"
                  className="group relative px-10 py-4 font-bold text-blue-600 bg-white rounded-xl shadow-2xl hover:shadow-3xl transition-all duration-300 transform hover:-translate-y-1 hover:scale-105 inline-block"
                >
                  <span className="relative z-10">Ver Catálogo Completo</span>
                </Link>
                {/* Link que vuelve al inicio de la página */}
                <Link 
                  href="/"
                  className="px-10 py-4 font-bold text-white bg-white/20 backdrop-blur-md rounded-xl border-2 border-white hover:bg-white/30 transition-all duration-300 transform hover:-translate-y-1 inline-block"
                >
                  Volver arriba
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}