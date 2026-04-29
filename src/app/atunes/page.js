'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

export default function AtunPage() {
  const [atunes, setAtunes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchAtunes = async () => {
      try {
        const apiUrl = process.env.NEXT_PUBLIC_API_URL;
        const response = await fetch(`${apiUrl}/api/atunes`);
        if (!response.ok) throw new Error('Error fetching data');
        const data = await response.json();
        setAtunes(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchAtunes();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-blue-600 mb-4"></div>
          <p className="text-xl text-gray-600">Cargando atunes frescos...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white flex items-center justify-center">
        <div className="text-center text-red-600 space-y-4">
          <p className="text-2xl font-bold">⚠️ Error</p>
          <p className="text-lg">No se pudo cargar los atunes: {error}</p>
          <p className="text-sm text-gray-600">Verifica que el backend está corriendo en puerto 3000</p>
          <Link href="/" className="inline-block text-blue-600 hover:text-blue-800 underline mt-4">
            Volver al inicio
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      <section className="max-w-6xl mx-auto px-6 py-12">
        <h1 className="text-5xl font-bold text-gray-900 mb-4">
          🐟 Catálogo de Atunes
        </h1>
        <p className="text-xl text-gray-600">
          Explora nuestra selección premium de atunes frescos del mundo
        </p>
      </section>

      <section className="max-w-6xl mx-auto px-6 pb-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {atunes.map((atun) => (
            <div
              key={atun._id}
              className="group relative bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 cursor-pointer"
            >
              <div className="relative h-48 bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center overflow-hidden">
                <div className="text-6xl group-hover:scale-110 transition-transform duration-300">
                  🐟
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
              </div>

              <div className="p-6 space-y-4">
                <h2 className="text-2xl font-bold text-gray-900 group-hover:text-blue-600 transition">
                  {atun.nombre}
                </h2>

                <div className="space-y-3">
                  <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg">
                    <span className="text-2xl">⚖️</span>
                    <div>
                      <p className="text-sm text-gray-600">Peso promedio</p>
                      <p className="font-bold text-gray-900">{atun.peso} kg</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg">
                    <span className="text-2xl">🌍</span>
                    <div>
                      <p className="text-sm text-gray-600">Origen</p>
                      <p className="font-bold text-gray-900">{atun.origen}</p>
                    </div>
                  </div>
                </div>

                <Link
                  href={`/blog/${atun._id}`}
                  className="block w-full text-center bg-gradient-to-r from-blue-500 to-blue-700 hover:from-blue-600 hover:to-blue-800 text-white font-bold py-3 rounded-lg transition transform hover:scale-105 mt-4"
                >
                  Ver detalles
                </Link>
              </div>

              <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full">
                <span className="text-sm font-semibold text-blue-600">#{atun._id.toString().slice(-4)}</span>
              </div>
            </div>
          ))}
        </div>

        {atunes.length === 0 && (
          <div className="text-center py-20">
            <p className="text-2xl text-gray-600">No hay atunes disponibles</p>
          </div>
        )}
      </section>

      <section className="bg-white py-12">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <p className="text-4xl font-bold text-blue-600">{atunes.length}</p>
              <p className="text-gray-600 mt-2">Especies disponibles</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-blue-600">
                {atunes.length > 0
                  ? (atunes.reduce((sum, a) => sum + a.peso, 0) / atunes.length).toFixed(1)
                  : 0} kg
              </p>
              <p className="text-gray-600 mt-2">Peso promedio</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-blue-600">
                {new Set(atunes.map(a => a.origen)).size}
              </p>
              <p className="text-gray-600 mt-2">Orígenes diferentes</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}