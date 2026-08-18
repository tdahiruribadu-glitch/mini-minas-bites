import '../styles/globals.css'
import type { AppProps } from 'next/app'
import Navbar from '../components/Navbar'

export default function App({ Component, pageProps }: AppProps) {
  return (
    <>
      <Navbar />
      <main className="max-w-6xl mx-auto p-4">
        <Component {...pageProps} />
      </main>
    </>
  )
}
