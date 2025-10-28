import { Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Dashboard from './pages/Dashboard.jsx'
import Event from './pages/Event.jsx'

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <header className="border-b bg-white">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link to="/" className="text-xl font-bold">
            <span className="text-sky-500">JBA</span>live
          </Link>
          <nav className="flex gap-4">
            <Link to="/" className="hover:text-sky-600">Home</Link>
            <Link to="/dashboard" className="hover:text-sky-600">Dashboard</Link>
          </nav>
        </div>
      </header>
      <main className="max-w-6xl mx-auto px-4 py-8">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/event/:id" element={<Event />} />
        </Routes>
      </main>
      <footer className="border-t bg-white">
        <div className="max-w-6xl mx-auto px-4 py-6 text-sm text-gray-500">
          © {new Date().getFullYear()} JBAlive — MVP
        </div>
      </footer>
    </div>
  )
}
