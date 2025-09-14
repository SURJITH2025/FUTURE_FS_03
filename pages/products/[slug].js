import { useRouter } from 'next/router'
import products from '../../data/products.json'
import Image from 'next/image'

export default function ProductPage(){
  const router = useRouter()
  const { slug } = router.query
  const product = products.find(p => p.slug === slug) || products[0]

  return (
    <div className="px-6 py-12 max-w-5xl mx-auto">
      <div className="flex flex-col md:flex-row gap-8">
        <div className="md:w-1/2 rounded-2xl overflow-hidden shadow-lg">
          <Image src={product.images[0]} alt={product.title} width={800} height={600} className="object-cover" />
        </div>
        <div className="md:w-1/2">
          <h1 className="text-3xl font-bold">{product.title}</h1>
          <p className="text-gray-600 mt-2">{product.shortDescription}</p>
          <div className="mt-4">
            <span className="text-2xl font-extrabold">${product.price}</span>
          </div>

          <div className="mt-6">
            <h3 className="font-semibold">Overview</h3>
            <p className="mt-2 text-gray-700">{product.description}</p>
          </div>

          <div className="mt-6">
            <h4 className="font-semibold">Specs</h4>
            <ul className="mt-2 space-y-1 text-gray-700">
              {Object.entries(product.specs).map(([k,v])=>(
                <li key={k}><strong>{k}:</strong> {Array.isArray(v)?v.join(', '):v}</li>
              ))}
            </ul>
          </div>

        </div>
      </div>
    </div>
  )
}
