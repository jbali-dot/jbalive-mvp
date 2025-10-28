import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'

export default function Home() {
  const [health, setHealth] = useState('Checking...')

  useEffect(() => {
    axios.get(import.meta.env.VITE_API_URL + '/health')
      .then(res => setHealth(res.data.status))
      .catch(() => setHealth('API not reachable'))
  }, [])

  return (
    <div className="space-y-6">
      <section className="p-6 bg-white rounded-2xl shadow">
        <h1 className="text-2xl font-semibold mb-2">Welcome to JBAlive</h1>
        <p className="text-gray-600">
          This is your MVP skeleton. Use the Dashboard to create events and share the event link.
        </p>
        <div className="mt-4 text-sm text-gray-500">API Health: <span className="font-medium">{health}</span></div>
      </section>

      <section className="p-6 bg-white rounded-2xl shadow">
        <h2 className="text-xl font-semibold mb-2">Quick Actions</h2>
        <div className="flex gap-3">
          <Link className="px-4 py-2 rounded-xl bg-sky-500 text-white" to="/dashboard">Go to Dashboard</Link>
          <a className="px-4 py-2 rounded-xl border" href="https://jba-consults.com" target="_blank">Visit JBA Consults</a>
        </div>
      </section>
    </div>
  )
}
