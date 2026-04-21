import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Atunes - Descubre nuestros mejores atunes",
  description: "Explora nuestra colección de atunes frescos del mundo",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-gradient-to-b from-blue-50 to-white">
        {/* Navbar */}
        <nav className="bg-white shadow-md sticky top-0 z-50">
          <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2">
              <span className="text-2xl font-bold text-blue-600">🐟 Atunes</span>
            </Link>
            <div className="flex gap-6">
              <Link 
                href="/" 
                className="text-gray-700 hover:text-blue-600 font-medium transition"
              >
                Inicio
              </Link>
              <Link 
                href="/atunes" 
                className="text-gray-700 hover:text-blue-600 font-medium transition"
              >
                Catálogo
              </Link>
            </div>
          </div>
        </nav>

        <main className="flex-1 w-full">{children}</main>

        {/* Footer */}
        <footer className="bg-gray-900 text-white py-8 mt-12">
          <div className="max-w-6xl mx-auto px-6 text-center">
            <p className="text-gray-400">© 2026 Atunes Premium. Todos los derechos reservados.</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
