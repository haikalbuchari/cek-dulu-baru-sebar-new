import { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Beranda from './pages/Beranda'
import Simulasi from './pages/Simulasi'
import CekBerita from './pages/CekBerita'
import Tentang from './pages/Tentang'

export default function App() {
  // Perpindahan halaman dengan useState.
  const [page, setPage] = useState('beranda')
  // Pesan yang sedang diuji, dibawa dari Beranda ke Simulasi.
  const [testMessage, setTestMessage] = useState('')

  // Scroll ke atas saat berpindah halaman.
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [page])

  const navigate = (id) => setPage(id)

  const startSimulation = (message) => {
    setTestMessage(message)
    setPage('simulasi')
  }

  return (
    <div className="app-bg flex min-h-screen flex-col font-sans text-slate-800">
      <Navbar page={page} setPage={navigate} />

      <main className="flex-1">
        {page === 'beranda' && <Beranda onStartSimulation={startSimulation} />}
        {page === 'simulasi' && <Simulasi key={testMessage} message={testMessage} />}
        {page === 'cek-berita' && <CekBerita />}
        {page === 'tentang' && <Tentang onNavigate={navigate} />}
      </main>

      <Footer />
    </div>
  )
}
