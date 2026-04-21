// Marca el componente como Client Component para poder usar hooks de React
'use client';

// Importa los hooks useEffect y useState de React
import { useEffect, useState } from 'react';
// Importa el hook useParams de Next.js para leer los parámetros de la URL dinámica
import { useParams } from 'next/navigation';
// Importa el componente Link de Next.js para navegación client-side
import Link from 'next/link';

export default function AtunDetail() {
  // Obtiene los parámetros de la ruta dinámica, en este caso el id del atún
  const params = useParams();
  // Estado que almacena los datos del atún obtenido de la API
  const [atun, setAtun] = useState(null);
  // Estado que controla si la petición está en curso
  const [loading, setLoading] = useState(true);
  // Estado que almacena el mensaje de error si la petición falla
  const [error, setError] = useState(null);

  // Ejecuta la petición a la API cada vez que cambia el id en la URL
  useEffect(() => {
    const fetchAtun = async () => {
      try {
        // Lee la URL base de la API desde las variables de entorno, con fallback a localhost:3000
        const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';
        // Realiza la petición GET al endpoint del atún concreto usando el id de la ruta
        const response = await fetch(`${apiUrl}/api/atunes/${params.id}`);
        // Si la respuesta no es OK lanza un error para ir al catch
        if (!response.ok) throw new Error('Atún no encontrado');
        // Convierte la respuesta a JSON
        const data = await response.json();
        // Guarda el atún en el estado
        setAtun(data);
      } catch (err) {
        // Guarda el mensaje de error en el estado
        setError(err.message);
      } finally {
        // Desactiva el estado de carga tanto si hay éxito como si hay error
        setLoading(false);
      }
    };

    // Solo ejecuta el fetch si el id ya está disponible en los parámetros de la ruta
    if (params.id) {
      fetchAtun();
    }
  // Se re-ejecuta cuando cambia el id del parámetro de la ruta
  }, [params.id]);

  // Muestra el spinner de carga mientras se espera la respuesta de la API
  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-blue-600 mb-4"></div>
          <p className="text-xl text-gray-600">Cargando información del atún...</p>
        </div>
      </div>
    );
  }

  // Muestra el mensaje de error si la petición falló
  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white flex items-center justify-center">
        <div className="text-center max-w-md space-y-4">
          <p className="text-2xl font-bold text-red-600">⚠️ Error</p>
          <p className="text-lg text-gray-600">{error}</p>
          <Link 
            href="/atunes"
            className="inline-block bg-blue-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-blue-700 transition"
          >
            Volver al catálogo
          </Link>
        </div>
      </div>
    );
  }

  // Muestra un mensaje si el atún no existe pero tampoco hubo error de red
  if (!atun) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white flex items-center justify-center">
        <p className="text-xl text-gray-600">Atún no encontrado</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      <div className="max-w-4xl mx-auto px-6 py-6">
        {/* Link para volver al listado del catálogo */}
        <Link href="/atunes" className="text-blue-600 hover:text-blue-800 font-medium">
          ← Volver al catálogo
        </Link>
      </div>

      <section className="max-w-4xl mx-auto px-6 pb-20">
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
          <div className="h-64 bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center">
            <span className="text-9xl">🐟</span>
          </div>

          <div className="p-12">
            <div className="mb-8">
              {/* Muestra el id del atún como identificador de especie */}
              <div className="inline-block bg-blue-100 text-blue-800 px-4 py-2 rounded-full mb-4 font-semibold">
                Especie #{atun.id}
              </div>
              {/* Muestra el nombre del atún como título principal */}
              <h1 className="text-5xl font-bold text-gray-900 mb-2">
                {atun.nombre}
              </h1>
              <p className="text-lg text-gray-600">
                Una selección premium de nuestro catálogo internacional
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 mb-12">
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-8">
                <div className="flex items-start gap-4">
                  <div className="text-5xl">⚖️</div>
                  <div className="flex-1">
                    <p className="text-gray-600 font-semibold mb-2">Peso promedio</p>
                    {/* Muestra el peso del atún */}
                    <p className="text-4xl font-bold text-blue-600">{atun.peso}</p>
                    <p className="text-gray-600 mt-2">kilogramos por espécimen</p>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-2xl p-8">
                <div className="flex items-start gap-4">
                  <div className="text-5xl">🌍</div>
                  <div className="flex-1">
                    <p className="text-gray-600 font-semibold mb-2">Origen geográfico</p>
                    {/* Muestra el origen geográfico del atún */}
                    <p className="text-4xl font-bold text-green-600">{atun.origen}</p>
                    <p className="text-gray-600 mt-2">zona de captura principal</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gray-50 rounded-2xl p-8 mb-12">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Información adicional</h2>
              <div className="space-y-4 text-gray-700">
                <div className="flex items-start gap-3">
                  <span className="text-2xl">✓</span>
                  <p>Capturado con métodos sostenibles y respetuosos con el medio ambiente</p>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-2xl">✓</span>
                  <p>Máxima frescura garantizada desde el océano hasta tu mesa</p>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-2xl">✓</span>
                  <p>Certificado y controlado por los más altos estándares de calidad</p>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-2xl">✓</span>
                  <p>Rico en Omega-3 y proteínas de alta calidad biológica</p>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              {/* Link para navegar de vuelta al catálogo */}
              <Link
                href="/atunes"
                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-6 rounded-xl text-center transition transform hover:scale-105"
              >
                Explorar más atunes
              </Link>
              {/* Botón para añadir el atún al carrito (sin lógica implementada aún) */}
              <button className="flex-1 border-2 border-blue-600 text-blue-600 hover:bg-blue-50 font-bold py-4 px-6 rounded-xl transition">
                Agregar al carrito
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Otros atunes que podrían interesarte</h2>
          {/* Link al catálogo completo desde la sección de atunes relacionados */}
          <Link
            href="/atunes"
            className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg transition"
          >
            Ver catálogo completo →
          </Link>
        </div>
      </section>
    </div>
  );
}