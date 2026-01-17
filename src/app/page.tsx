import { getDashboardStats } from './actions'
import Link from 'next/link'

export default async function Home() {
  // In a real generic app, we might handle first-run setup here if no config exists.
  // For now, we assume config and DB are ready.

  let stats = { total: 0, active: 0, expiringSoon: 0 }
  try {
    stats = await getDashboardStats()
  } catch (e) {
    console.error("Failed to fetch stats", e)
    // Fallback or showing error handled in UI
  }

  return (
    <div>
      <section className="mb-8">
        <h2 className="text-2xl font-bold mb-4">Dashboard</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem' }}>
          <div className="card">
            <h3 className="text-lg text-gray-500 font-medium">Total Licenses</h3>
            <p className="text-5xl font-extrabold mt-2 text-transparent bg-clip-text bg-gradient-to-r from-gray-700 to-gray-900 dark:from-gray-100 dark:to-gray-300">
              {stats.total}
            </p>
          </div>
          <div className="card">
            <h3 className="text-lg text-gray-500 font-medium">Active Licenses</h3>
            <p className="text-5xl font-extrabold mt-2 text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-purple-500" style={{ color: 'var(--primary)' }}>
              {stats.active}
            </p>
          </div>
          <div className="card">
            <h3 className="text-lg text-gray-500 font-medium">Expiring Later (30 days)</h3>
            <p className="text-5xl font-extrabold mt-2" style={{ color: stats.expiringSoon > 0 ? 'var(--accent)' : 'inherit' }}>
              {stats.expiringSoon}
            </p>
          </div>
        </div>
      </section>

      <section className="card flex flex-col gap-4 items-start">
        <h3 className="text-xl font-semibold">Quick Actions</h3>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <Link href="/licenses/new" className="btn btn-primary">
            Add New License
          </Link>
          <Link href="/licenses" className="btn btn-secondary">
            View All Licenses
          </Link>
        </div>
      </section>
    </div>
  )
}
