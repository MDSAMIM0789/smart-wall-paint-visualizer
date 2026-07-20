import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { HiOutlineUpload, HiOutlineColorSwatch, HiOutlinePhotograph, HiOutlineCog } from 'react-icons/hi'
import { useApp } from '../../context/AppContext.jsx'

const quickActions = [
  { icon: HiOutlineUpload, label: 'New Visualization', to: '/visualizer' },
  { icon: HiOutlineColorSwatch, label: 'Browse Colors', to: '/colors' },
  { icon: HiOutlinePhotograph, label: 'Browse Textures', to: '/textures' },
  { icon: HiOutlineCog, label: 'My Projects', to: '/projects' },
]

export default function Dashboard() {
  const { user, projects } = useApp()
  const recent = projects.slice(0, 3)

  return (
    <div className="section">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="card p-8 bg-gradient-to-br from-primary to-secondary text-white mb-10">
        <h1 className="text-2xl md:text-3xl font-bold">Welcome back{user?.name ? `, ${user.name}` : ''} 👋</h1>
        <p className="text-white/80 mt-2">Pick up where you left off, or start a fresh room visualization.</p>
        <Link to="/visualizer" className="btn-accent mt-6 inline-flex">
          <HiOutlineUpload /> Upload New Image
        </Link>
      </motion.div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-14">
        {quickActions.map((a, i) => (
          <motion.div key={a.label} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}>
            <Link to={a.to} className="card p-6 flex flex-col items-start gap-3 hover:shadow-lift hover:-translate-y-1 transition-all">
              <div className="w-11 h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                <a.icon size={22} />
              </div>
              <p className="font-semibold text-slate-800 text-sm">{a.label}</p>
            </Link>
          </motion.div>
        ))}
      </div>

      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-slate-900">Recent Projects</h2>
        <Link to="/projects" className="text-primary text-sm font-semibold">View all</Link>
      </div>

      {recent.length === 0 ? (
        <div className="card p-14 text-center text-slate-400">
          <HiOutlinePhotograph size={40} className="mx-auto mb-4" />
          <p className="font-medium text-slate-600">No projects yet</p>
          <p className="text-sm mt-1">Your saved visualizations will show up here.</p>
          <Link to="/visualizer" className="btn-primary mt-6 inline-flex">Start a Project</Link>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {recent.map((p) => (
            <div key={p.id} className="card overflow-hidden">
              <img src={p.thumbnail} alt={p.name} className="h-40 w-full object-cover" />
              <div className="p-4">
                <p className="font-semibold text-sm">{p.name}</p>
                <p className="text-xs text-slate-400 mt-1">{new Date(p.date).toLocaleDateString()}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
