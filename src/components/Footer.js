export default function Footer(){
  return (
    <footer className="mt-12 border-t bg-white">
      <div className="max-w-7xl mx-auto px-6 py-8 text-sm text-gray-600 flex justify-between">
        <div>© {new Date().getFullYear()} Nexxa — Crafted with AI</div>
        <div>Privacy · Terms · Contact</div>
      </div>
    </footer>
  )
}
