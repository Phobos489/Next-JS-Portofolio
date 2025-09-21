import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-900">
      {/* Navbar */}
      <nav className="bg-gray-900 fixed w-full z-50 top-0 border-b border-gray-800">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              {/* Perbesar ukuran container ikon dari w-8 h-8 menjadi w-10 h-10 */}
              <div className="w-20 h-20 relative">
                <Image
                  src="/next.svg"
                  alt="Next.js Logo"
                  fill
                  className="object-contain invert"
                />
              </div>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <Link href="#home" className="text-gray-300 hover:text-blue-400">
                Home
              </Link>
              <Link href="#about" className="text-gray-300 hover:text-blue-400">
                About
              </Link>
              <Link href="#projects" className="text-gray-300 hover:text-blue-400">
                Projects
              </Link>
              <Link href="#contact" className="text-gray-300 hover:text-blue-400">
                Contact
              </Link>
            </div>
            <div className="flex md:hidden items-center">
              <button className="text-gray-300">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section - Pengenalan Singkat */}
      <section id="home" className="min-h-screen flex items-center justify-center pt-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-900 to-gray-800">
        <div className="max-w-5xl mx-auto text-center">
          <div className="relative w-32 h-32 mx-auto mb-8 rounded-full overflow-hidden border-4 border-gray-800 shadow-lg">
            <Image
              src="/next.svg" // Ganti dengan path foto Anda
              alt="Profile"
              fill
              className="object-cover invert"
            />
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-6">
            Rio Syamsuri
          </h1>
          <p className="text-xl text-gray-300 mb-4">
            Full Stack Developer & UI/UX Designer
          </p>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto mb-10">
            Saya membuat pengalaman digital yang indah, fungsional, dan mudah diakses.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-gradient-to-r from-blue-600 to-indigo-700 hover:from-blue-700 hover:to-indigo-800 text-white font-medium py-3 px-8 rounded-lg transition-all duration-300 transform hover:-translate-y-1 shadow-lg hover:shadow-xl flex items-center justify-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-11a1 1 0 10-2 0v2H7a1 1 0 100 2h2v2a1 1 0 102 0v-2h2a1 1 0 100-2h-2V7z" clipRule="evenodd" />
              </svg>
              Lihat Projek
            </button>
            <button className="border border-gray-700 text-gray-300 font-medium py-3 px-8 rounded-lg transition-all duration-300 transform hover:-translate-y-1 hover:bg-gray-800/50 hover:shadow-lg flex items-center justify-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
              Download CV
            </button>
          </div>
        </div>
      </section>

      {/* About Section - Tentang Diri */}
      <section id="about" className="min-h-screen flex items-center justify-center py-16 px-4 sm:px-6 lg:px-8 bg-gray-900">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-white mb-12">Tentang Saya</h2>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="flex justify-center">
              <div className="relative w-64 h-64 flex items-center justify-center">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-700 to-purple-800 rounded-full opacity-30 blur-xl"></div>
                <div className="relative w-48 h-48 bg-gradient-to-br from-gray-800 to-gray-700 rounded-full flex items-center justify-center p-8 shadow-lg border border-gray-700">
                  <div className="relative w-full h-full">
                    <Image
                      src="/next.svg"
                      alt="Next.js"
                      fill
                      className="object-contain invert p-6"
                    />
                  </div>
                </div>
                <div className="absolute -bottom-2 -right-2 w-24 h-24 bg-gradient-to-br from-green-700 to-blue-700 rounded-full flex items-center justify-center p-4 shadow-lg border border-gray-700">
                  <svg className="w-full h-full text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                  </svg>
                </div>
                <div className="absolute -top-2 -left-2 w-16 h-16 bg-gradient-to-br from-yellow-600 to-red-700 rounded-full flex items-center justify-center p-3 shadow-lg border border-gray-700">
                  <svg className="w-full h-full text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.924 7.625a1.523 1.523 0 0 1-1.238-1.044l-1.515-5.414a1.537 1.537 0 0 0-2.226-1.009L4.334 6.688a1.536 1.536 0 0 0-.835 1.344v10.462c0 .553.448 1.001 1.001 1.001h15.002c.553 0 1.001-.448 1.001-1.001V8.931c0-.122-.025-.243-.073-.357l-.996-2.544a1.527 1.527 0 0 1 .073-1.188l.448-1.077a1.529 1.529 0 0 1 1.238-.832l2.85-.16a1.536 1.536 0 0 1 1.431 1.431l.16 2.85a1.529 1.529 0 0 1-.832 1.238l-1.077.448a1.527 1.527 0 0 1-1.188.073l-2.544-.996a1.536 1.536 0 0 1-1.069-1.44v-1.077a1.536 1.536 0 0 0-1.536-1.536h-2.85a1.536 1.536 0 0 0-1.536 1.536v2.85c0 .553.448 1.001 1.001 1.001h10.462c.553 0 1.001-.448 1.001-1.001V7.625z"/>
                  </svg>
                </div>
              </div>
            </div>
            <div>
              <p className="text-lg text-gray-300 mb-6">
                Halo! Saya Rio Syamsuri, seorang Full Stack Developer dengan passion dalam menciptakan 
                aplikasi web yang menarik dan fungsional. Dengan lebih dari 5 tahun pengalaman 
                di industri teknologi, saya telah mengembangkan berbagai jenis aplikasi dari 
                konsep hingga deployment.
              </p>
              <p className="text-lg text-gray-300 mb-6">
                Saya memiliki keahlian khusus dalam ekosistem JavaScript modern, dengan fokus pada 
                <span className="font-semibold text-blue-400"> Next.js</span> untuk membangun aplikasi web yang cepat, SEO-friendly, dan scalable. 
                Saya selalu bersemangat untuk mempelajari hal-hal baru dan tantangan teknis 
                yang memacu kreativitas.
              </p>
              <div className="flex flex-wrap gap-3 mt-8">
                <span className="bg-blue-900 text-blue-200 px-3 py-1 rounded-full text-sm">
                  JavaScript
                </span>
                <span className="bg-green-900 text-green-200 px-3 py-1 rounded-full text-sm">
                  React
                </span>
                <span className="bg-purple-900 text-purple-200 px-3 py-1 rounded-full text-sm">
                  Next.js
                </span>
                <span className="bg-red-900 text-red-200 px-3 py-1 rounded-full text-sm">
                  Node.js
                </span>
                <span className="bg-yellow-900 text-yellow-200 px-3 py-1 rounded-full text-sm">
                  CSS/Tailwind
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="min-h-screen flex items-center justify-center py-16 px-4 sm:px-6 lg:px-8 bg-gray-800">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-white mb-12">Proyek Saya</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-gray-900 rounded-lg overflow-hidden shadow-lg border border-gray-700">
              <div className="h-48 bg-gradient-to-r from-blue-700 to-purple-800 relative">
                <Image
                  src="/window.svg"
                  alt="Project 1"
                  fill
                  className="object-cover opacity-20 p-8 invert"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-white text-xl font-bold">E-Commerce App</span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-white mb-3">Platform E-Commerce</h3>
                <p className="text-gray-300 mb-4">
                  Aplikasi e-commerce lengkap dengan keranjang belanja, pembayaran, dan dashboard admin.
                </p>
                <div className="flex flex-wrap gap-2">
                  <span className="bg-blue-900 text-blue-200 px-2 py-1 rounded text-xs">
                    Next.js
                  </span>
                  <span className="bg-green-900 text-green-200 px-2 py-1 rounded text-xs">
                    MongoDB
                  </span>
                  <span className="bg-purple-900 text-purple-200 px-2 py-1 rounded text-xs">
                    Stripe
                  </span>
                </div>
              </div>
            </div>

            <div className="bg-gray-900 rounded-lg overflow-hidden shadow-lg border border-gray-700">
              <div className="h-48 bg-gradient-to-r from-green-700 to-blue-700 relative">
                <Image
                  src="/file.svg"
                  alt="Project 2"
                  fill
                  className="object-cover opacity-20 p-8 invert"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-white text-xl font-bold">Task Manager</span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-white mb-3">Aplikasi Manajemen Tugas</h3>
                <p className="text-gray-300 mb-4">
                  Aplikasi produktivitas dengan fitur kolaborasi tim, pelacakan waktu, dan integrasi kalender.
                </p>
                <div className="flex flex-wrap gap-2">
                  <span className="bg-blue-900 text-blue-200 px-2 py-1 rounded text-xs">
                    React
                  </span>
                  <span className="bg-red-900 text-red-200 px-2 py-1 rounded text-xs">
                    Firebase
                  </span>
                  <span className="bg-yellow-900 text-yellow-200 px-2 py-1 rounded text-xs">
                    Material UI
                  </span>
                </div>
              </div>
            </div>

            <div className="bg-gray-900 rounded-lg overflow-hidden shadow-lg border border-gray-700">
              <div className="h-48 bg-gradient-to-r from-purple-700 to-pink-700 relative">
                <Image
                  src="/globe.svg"
                  alt="Project 3"
                  fill
                  className="object-cover opacity-20 p-8 invert"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-white text-xl font-bold">Travel Blog</span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-white mb-3">Blog Perjalanan</h3>
                <p className="text-gray-300 mb-4">
                  Platform blog dengan sistem CMS kustom, tagging, dan pencarian konten yang canggih.
                </p>
                <div className="flex flex-wrap gap-2">
                  <span className="bg-blue-900 text-blue-200 px-2 py-1 rounded text-xs">
                    Gatsby
                  </span>
                  <span className="bg-gray-800 text-gray-200 px-2 py-1 rounded text-xs">
                    GraphQL
                  </span>
                  <span className="bg-green-900 text-green-200 px-2 py-1 rounded text-xs">
                    Contentful
                  </span>
                </div>
              </div>
            </div>

            <div className="bg-gray-900 rounded-lg overflow-hidden shadow-lg border border-gray-700">
              <div className="h-48 bg-gradient-to-r from-orange-700 to-red-700 relative">
                <Image
                  src="/next.svg"
                  alt="Project 4"
                  fill
                  className="object-cover opacity-20 p-8 invert"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-white text-xl font-bold">Health App</span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-white mb-3">Aplikasi Kesehatan</h3>
                <p className="text-gray-300 mb-4">
                  Aplikasi pelacakan kesehatan dengan integrasi wearable devices dan analitik data.
                </p>
                <div className="flex flex-wrap gap-2">
                  <span className="bg-blue-900 text-blue-200 px-2 py-1 rounded text-xs">
                    React Native
                  </span>
                  <span className="bg-red-900 text-red-200 px-2 py-1 rounded text-xs">
                    Node.js
                  </span>
                  <span className="bg-purple-900 text-purple-200 px-2 py-1 rounded text-xs">
                    MySQL
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="min-h-screen flex items-center justify-center py-16 px-4 sm:px-6 lg:px-8 bg-gray-900">
        <div className="max-w-5xl mx-auto w-full">
          <h2 className="text-3xl font-bold text-center text-white mb-12">Hubungi Saya</h2>
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-xl font-semibold text-white mb-6">Mari terhubung!</h3>
              <p className="text-lg text-gray-300 mb-8">
                Saya selalu terbuka untuk mendiskusikan proyek baru, peluang kreatif, atau sekadar berbagi ide.
              </p>
              <div className="space-y-4">
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-blue-900 rounded-lg flex items-center justify-center mr-4">
                    <svg className="w-5 h-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-gray-300">Email</p>
                    <p className="text-white">rio.syamsuri@example.com</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-green-900 rounded-lg flex items-center justify-center mr-4">
                    <svg className="w-5 h-5 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-gray-300">LinkedIn</p>
                    <p className="text-white">linkedin.com/in/riosyamsuri</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-purple-900 rounded-lg flex items-center justify-center mr-4">
                    <svg className="w-5 h-5 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-gray-300">GitHub</p>
                    <p className="text-white">github.com/riosyamsuri</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-gray-800 p-8 rounded-lg border border-gray-700">
              <form className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">
                    Nama
                  </label>
                  <input
                    type="text"
                    id="name"
                    className="w-full px-4 py-3 border border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-gray-700 text-white"
                    placeholder="Nama lengkap"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    className="w-full px-4 py-3 border border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-gray-700 text-white"
                    placeholder="alamat@email.com"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">
                    Pesan
                  </label>
                  <textarea
                    id="message"
                    rows="5"
                    className="w-full px-4 py-3 border border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-gray-700 text-white"
                    placeholder="Tulis pesan Anda di sini..."
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-6 rounded-lg transition duration-300"
                >
                  Kirim Pesan
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4 sm:px-6 lg:px-8 border-t border-gray-800">
        <div className="max-w-5xl mx-auto text-center">
          <h3 className="text-2xl font-bold mb-6">Rio Syamsuri</h3>
          <p className="text-gray-400 max-w-2xl mx-auto mb-8">
            Full Stack Developer yang passionate dalam menciptakan solusi digital inovatif dan user-friendly.
          </p>
          <div className="flex justify-center space-x-6 mb-8">
            <a href="#" className="text-gray-400 hover:text-white transition duration-300">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
              </svg>
            </a>
            <a href="#" className="text-gray-400 hover:text-white transition duration-300">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.790-1.75-1.764s.784-1.764 1.75-1.764 1.75.790 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
              </svg>
            </a>
            <a href="#" className="text-gray-400 hover:text-white transition duration-300">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
              </svg>
            </a>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
            <p>© {new Date().getFullYear()} Rio Syamsuri. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}