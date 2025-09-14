import Link from 'next/link'

export default function ProductCard({ product }){
  return (
    <article className="bg-white rounded-2xl shadow hover:shadow-lg transition overflow-hidden">
      <div className="h-56 bg-gradient-to-br from-primaryStart to-primaryEnd flex items-center justify-center">
        <img src={product.images[0]} alt={product.title} className="object-contain h-44" />
      </div>
      <div className="p-4">
        <h3 className="text-lg font-semibold">{product.title}</h3>
        <p className="text-sm text-gray-500 mt-1">{product.shortDescription}</p>
        <div className="mt-4 flex items-center justify-between">
          <span className="text-xl font-bold">${product.price}</span>
          <Link
            href={`/products/${product.slug}`}
            className="px-3 py-2 rounded-lg bg-white border"
          >
            View
          </Link>
        </div>
      </div>
    </article>
  )
}
