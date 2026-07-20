import { motion } from 'framer-motion'
import { HiOutlinePhotograph, HiOutlineTrash, HiOutlineDownload, HiOutlineDuplicate, HiOutlinePencil } from 'react-icons/hi'
import { Link } from 'react-router-dom'
import { useApp } from '../../context/AppContext.jsx'

export default function Projects() {
  const { projects, deleteProject, saveProject } = useApp()

  const duplicate = (p) => saveProject({ name: `${p.name} (Copy)`, thumbnail: p.thumbnail })

  const download = (p) => {
    const link = document.createElement('a')
    link.download = `${p.name}.jpg`
    link.href = p.thumbnail
    link.click()
  }

  return (
    <div className="section">
      <div className="flex items-center justify-between mb-10 flex-wrap gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Saved Projects</h1>
          <p className="text-slate-500 mt-2">All the room designs you've saved from the visualizer.</p>
        </div>
        <Link to="/visualizer" className="btn-primary">New Project</Link>
      </div>

      {projects.length === 0 ? (
        <div className="card p-16 text-center text-slate-400">
          <HiOutlinePhotograph size={44} className="mx-auto mb-4" />
          <p className="font-medium text-slate-600">No saved projects yet</p>
          <p className="text-sm mt-1">Save a design from the Visualizer to see it here.</p>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((p, i) => (
            <motion.div key={p.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }} className="card overflow-hidden">
              <img src={p.thumbnail} alt={p.name} className="h-44 w-full object-cover" />
              <div className="p-5">
                <p className="font-semibold text-slate-800">{p.name}</p>
                <p className="text-xs text-slate-400 mt-1">{new Date(p.date).toLocaleDateString()}</p>
                <div className="flex items-center gap-2 mt-4">
                  <button onClick={() => download(p)} title="Download" className="p-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600"><HiOutlineDownload size={16} /></button>
                  <button onClick={() => duplicate(p)} title="Duplicate" className="p-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600"><HiOutlineDuplicate size={16} /></button>
                  <Link to="/visualizer" title="Edit" className="p-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600"><HiOutlinePencil size={16} /></Link>
                  <button onClick={() => deleteProject(p.id)} title="Delete" className="p-2 rounded-lg bg-red-50 hover:bg-red-100 text-red-500 ml-auto"><HiOutlineTrash size={16} /></button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  )
}
