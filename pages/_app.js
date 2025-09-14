import '../styles/globals.css'
import Header from '../src/components/Header'
import Footer from '../src/components/Footer'

export default function App({ Component, pageProps }) {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-gradient-to-b from-light to-white">
        <Component {...pageProps} />
      </main>
      <Footer />
    </>
  )
}
