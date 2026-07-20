import { useState } from 'react'
import { HiOutlineUsers, HiOutlineColorSwatch, HiOutlinePhotograph, HiOutlineChartBar, HiOutlineViewGrid } from 'react-icons/hi'
import { colors } from '../../data/colors.js'
import { textures } from '../../data/textures.js'

const nav = [
  { id: 'overview', label: 'Overview', icon: HiOutlineViewGrid },
  { id: 'users', label: 'Users', icon: HiOutlineUsers },
  { id: 'colors', label: 'Color Library', icon: HiOutlineColorSwatch },
  { id: 'textures', label: 'Texture Library', icon: HiOutlinePhotograph },
  { id: 'analytics', label: 'Analytics', icon: HiOutlineChartBar },
]

const mockUsers = [
  { id: 1, name: 'Amara Okafor', email: 'amara@example.com', projects: 4 },
  { id: 2, name: 'Daniel Reyes', email: 'daniel@example.com', projects: 12 },
  { id: 3, name: 'Priya Nathan', email: 'priya@example.com', projects: 1 },
]

const stats = [
  { label: 'Total Users', value: '3,214' },
  { label: 'Projects Created', value: '18,902' },
  { label: 'Colors in Library', value: colors.length + ' shown' },
  { label: 'Textures in Library', value: textures.length + ' shown' },
]

export default function Admin() {
  const [tab, setTab] = useState('overview')

  return (
    <div className="max-w-7xl mx-auto px-6 md:px-10 py-12 grid lg:grid-cols-[220px_1fr] gap-8">
      <aside className="card p-4 h-fit">
        {nav.map((n) => (
          <button
            key={n.id}
            onClick={() => setTab(n.id)}
            className={`w-full flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium mb-1 transition-colors ${tab === n.id ? 'bg-primary text-white' : 'text-slate-600 hover:bg-slate-100'}`}
          >
            <n.icon size={17} /> {n.label}
          </button>
        ))}
      </aside>

      <div>
        {tab === 'overview' && (
          <div>
            <h1 className="text-2xl font-bold text-slate-900 mb-6">Dashboard Overview</h1>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {stats.map((s) => (
                <div key={s.label} className="card p-6">
                  <p className="text-2xl font-bold text-primary">{s.value}</p>
                  <p className="text-xs text-slate-500 mt-1">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === 'users' && (
          <div>
            <h1 className="text-2xl font-bold text-slate-900 mb-6">Manage Users</h1>
            <div className="card overflow-hidden">
              <table className="w-full text-sm">
                <thead className="bg-slate-50 text-slate-500 text-left">
                  <tr>
                    <th className="px-5 py-3 font-medium">Name</th>
                    <th className="px-5 py-3 font-medium">Email</th>
                    <th className="px-5 py-3 font-medium">Projects</th>
                    <th className="px-5 py-3"></th>
                  </tr>
                </thead>
                <tbody>
                  {mockUsers.map((u) => (
                    <tr key={u.id} className="border-t border-slate-100">
                      <td className="px-5 py-3">{u.name}</td>
                      <td className="px-5 py-3 text-slate-500">{u.email}</td>
                      <td className="px-5 py-3">{u.projects}</td>
                      <td className="px-5 py-3 text-right"><button className="text-red-500 text-xs font-medium">Delete</button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {tab === 'colors' && (
          <div>
            <h1 className="text-2xl font-bold text-slate-900 mb-6">Color Library ({colors.length})</h1>
            <div className="grid grid-cols-4 sm:grid-cols-6 gap-3">
              {colors.map((c) => (
                <div key={c.id} className="card p-3 text-center">
                  <div className="h-12 rounded-lg mb-2" style={{ backgroundColor: c.hex }} />
                  <p className="text-[11px] font-medium truncate">{c.name}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === 'textures' && (
          <div>
            <h1 className="text-2xl font-bold text-slate-900 mb-6">Texture Library ({textures.length})</h1>
            <div className="grid grid-cols-3 sm:grid-cols-5 gap-3">
              {textures.map((t) => (
                <div key={t.id} className="card p-3 text-center">
                  <div className="h-12 rounded-lg mb-2" style={{ background: t.swatch }} />
                  <p className="text-[11px] font-medium truncate">{t.name}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === 'analytics' && (
          <div>
            <h1 className="text-2xl font-bold text-slate-900 mb-6">Analytics</h1>
            <div className="card p-10 text-center text-slate-400">Analytics charts placeholder — wire to real usage data once backend is connected.</div>
          </div>
        )}
      </div>
    </div>
  )
}
