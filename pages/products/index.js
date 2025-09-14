import Link from 'next/link'
import products from '../../data/products.json'
import ProductCard from '../../src/components/ProductCard'

export default function ProductsPage() {
  return (
    <div className="px-6 py-12 max-w-7xl mx-auto">
      <h1 className="text-3xl font-bold">All Products</h1>
      <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((p) => (
          <ProductCard key={p.slug} product={p} />
        ))}
      </div>

      <div className="mt-12">
        <Link
          href="/"
          className="px-6 py-3 rounded-full bg-gradient-to-r from-primaryStart to-primaryEnd text-white font-semibold shadow-lg"
        >
          Back to Home
        </Link>
      </div>
    </div>
  )
}
