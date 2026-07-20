import { FaFillDrip, FaPaintBrush, FaDrawPolygon } from 'react-icons/fa'

const tools = [
  { id: 'fill', icon: FaFillDrip, label: 'Magic Fill' },
  { id: 'brush', icon: FaPaintBrush, label: 'Brush' },
  { id: 'polygon', icon: FaDrawPolygon, label: 'Polygon' },
]

export default function Toolbar({ tool, setTool, brushSize, setBrushSize, tolerance, setTolerance, polygonActive, closePolygon }) {
  return (
    <aside className="lg:w-64 w-full bg-slate-900 border-b lg:border-b-0 lg:border-r border-slate-800 p-5 flex lg:flex-col gap-4 overflow-x-auto lg:overflow-visible">
      <div className="flex lg:flex-col gap-2 shrink-0">
        {tools.map((t) => (
          <button
            key={t.id}
            onClick={() => setTool(t.id)}
            className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-colors shrink-0 ${
              tool === t.id ? 'bg-primary text-white' : 'text-slate-300 hover:bg-slate-800'
            }`}
          >
            <t.icon size={15} /> {t.label}
          </button>
        ))}
      </div>

      <div className="hidden lg:block h-px bg-slate-800" />

      {tool === 'brush' && (
        <div className="shrink-0 w-48 lg:w-full">
          <label className="text-xs text-slate-400 flex justify-between mb-2">Brush Size <span>{brushSize}px</span></label>
          <input type="range" min="6" max="80" value={brushSize} onChange={(e) => setBrushSize(Number(e.target.value))} className="w-full accent-primary" />
        </div>
      )}

      {tool === 'fill' && (
        <div className="shrink-0 w-48 lg:w-full">
          <label className="text-xs text-slate-400 flex justify-between mb-2">Fill Sensitivity <span>{tolerance}</span></label>
          <input type="range" min="8" max="80" value={tolerance} onChange={(e) => setTolerance(Number(e.target.value))} className="w-full accent-primary" />
          <p className="text-[11px] text-slate-500 mt-1">Higher = fills a wider color range in one click.</p>
        </div>
      )}

      {tool === 'polygon' && (
        <div className="shrink-0 w-48 lg:w-full">
          <p className="text-xs text-slate-400 mb-2">Click points on the canvas to trace a wall region.</p>
          <button onClick={closePolygon} disabled={!polygonActive} className="btn-primary w-full py-2 text-xs disabled:opacity-30">Close Shape</button>
        </div>
      )}
    </aside>
  )
}
