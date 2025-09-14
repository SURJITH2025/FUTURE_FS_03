import Link from 'next/link'
export default function Header(){
  return (
    <header className="bg-white/60 backdrop-blur sticky top-0 z-40 border-b">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="/"><a className="flex items-center gap-3">
          <img src="/logo-sample.svg" alt="logo" className="w-10 h-10" />
          <span className="font-semibold text-lg">Nexxa</span>
        </a></Link>
        <nav className="hidden md:flex items-center gap-6">
          <Link href="/products"><a>Products</a></Link>
          <Link href="/about"><a>About</a></Link>
          <Link href="/blog"><a>Blog</a></Link>
        </nav>
        <div className="flex items-center gap-3">
          <Link href="/products"><a className="px-3 py-2 rounded-lg bg-gradient-to-r from-primaryStart to-primaryEnd text-white">Shop</a></Link>
        </div>
      </div>
    </header>
  )
}
