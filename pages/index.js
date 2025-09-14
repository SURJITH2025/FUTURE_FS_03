import Link from 'next/link'
import Image from 'next/image'
import products from '../data/products.json'
import ProductCard from '../src/components/ProductCard'

export default function Home() {
  const featured = products.slice(0,4)
  return (
    <div className="px-6 py-12 max-w-7xl mx-auto">
      <section className="flex flex-col md:flex-row items-center gap-8">
        <div className="flex-1">
          <h1 className="text-4xl md:text-6xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-primaryStart to-primaryEnd">
            Nexxa — Reimagined
          </h1>
          <p className="mt-4 text-lg text-gray-600 max-w-xl">
            A colorful, professional rebrand inspired by Apple’s clarity, Domino’s product focus and Starbucks’ warm lifestyle. Explore interactive product views and AI-driven assets.
          </p>
          <div className="mt-6 flex gap-4">
            <Link
              href="/products"
              className="px-6 py-3 rounded-full bg-gradient-to-r from-primaryStart to-primaryEnd text-white font-semibold shadow-lg"
            >
              Explore Products
            </Link>
            <Link
              href="#studio"
              className="px-6 py-3 rounded-full border border-gray-200"
            >
              Brand Studio
            </Link>
          </div>
        </div>
        <div className="flex-1">
          <div className="rounded-3xl overflow-hidden shadow-2xl">
            <Image src="/hero-sample.jpg" alt="hero" width={900} height={600} className="object-cover" />
          </div>
        </div>
      </section>

      <section className="mt-16">
        <h2 className="text-2xl font-semibold">Featured Products</h2>
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featured.map(p => <ProductCard key={p.slug} product={p} />)}
        </div>
      </section>

      <section id="studio" className="mt-20 p-6 bg-gradient-to-r from-primaryStart/10 to-primaryEnd/10 rounded-xl">
        <h3 className="text-xl font-semibold">Brand Studio</h3>
        <p className="mt-2 text-gray-700">AI-generated logos, color palettes, and downloadable assets (placeholders included).</p>
        <div className="mt-4 flex gap-4">
          <div className="p-4 bg-white rounded-xl shadow">
            <img src="/logo-sample.svg" className="w-36" alt="logo" />
            <p className="mt-2 font-medium">Nexxa — Wordmark</p>
          </div>
          <div className="p-4 bg-white rounded-xl shadow">
            <div className="w-36 h-12 rounded-lg" style={{background:'linear-gradient(90deg,#6A5CFF,#FF6A88)'}}></div>
            <p className="mt-2 font-medium">Primary Gradient</p>
          </div>
        </div>
      </section>
    </div>
  )
}
