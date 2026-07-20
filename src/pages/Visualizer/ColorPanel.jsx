import { useState } from 'react'
import { colors } from '../../data/colors.js'
import { hexToRgb } from '../../utils/paintEngine.js'

export default function ColorPanel({ color, setColor, opacity, setOpacity, disabled }) {
  const [search, setSearch] = useState('')
  const [hexInput, setHexInput] = useState(color)
  const rgb = hexToRgb(color)

  const filtered = colors.filter((c) => c.name.toLowerCase().includes(search.toLowerCase()) || c.hex.toLowerCase().includes(search.toLowerCase()))

  const applyHex = (val) => {
    setHexInput(val)
    if (/^#([0-9A-Fa-f]{6})$/.test(val)) setColor(val)
  }

  return (
    <aside className={`lg:w-80 w-full bg-slate-900 border-t lg:border-t-0 lg:border-l border-slate-800 p-5 flex flex-col gap-5 ${disabled ? 'opacity-50 pointer-events-none' : ''}`}>
      <div>
        <label className="text-xs text-slate-400 mb-2 block">Search Colors</label>
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Try 'blue' or '#3E6E8E'"
          className="w-full rounded-xl bg-slate-800 border border-slate-700 text-white text-sm px-3 py-2.5 focus-ring"
        />
      </div>

      <div className="flex items-center gap-3">
        <div className="w-12 h-12 rounded-xl border-2 border-slate-700 shrink-0" style={{ backgroundColor: color }} />
        <div className="flex-1 space-y-1.5">
          <input
            value={hexInput}
            onChange={(e) => applyHex(e.target.value)}
            className="w-full rounded-lg bg-slate-800 border border-slate-700 text-white text-xs px-2.5 py-1.5 focus-ring font-mono"
          />
          <p className="text-[11px] text-slate-500">RGB {rgb.r}, {rgb.g}, {rgb.b}</p>
        </div>
        <input type="color" value={color} onChange={(e) => { setColor(e.target.value); setHexInput(e.target.value) }} className="w-9 h-9 rounded-lg overflow-hidden bg-transparent cursor-pointer" />
      </div>

      <div>
        <label className="text-xs text-slate-400 flex justify-between mb-2">Opacity <span>{Math.round(opacity * 100)}%</span></label>
        <input type="range" min="0.15" max="1" step="0.05" value={opacity} onChange={(e) => setOpacity(Number(e.target.value))} className="w-full accent-primary" />
      </div>

      <div className="flex-1 overflow-y-auto">
        <p className="text-xs text-slate-400 mb-2">Color Library</p>
        <div className="grid grid-cols-5 gap-2">
          {filtered.map((c) => (
            <button
              key={c.id}
              onClick={() => { setColor(c.hex); setHexInput(c.hex) }}
              title={`${c.name} · ${c.hex}`}
              className={`aspect-square rounded-lg border-2 transition-transform hover:scale-110 ${color === c.hex ? 'border-white' : 'border-transparent'}`}
              style={{ backgroundColor: c.hex }}
            />
          ))}
        </div>
      </div>
    </aside>
  )
}
