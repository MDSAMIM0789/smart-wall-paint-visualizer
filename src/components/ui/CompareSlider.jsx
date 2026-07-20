import { useRef, useState, useCallback } from 'react'
import { HiOutlineArrowsExpand } from 'react-icons/hi'

export default function CompareSlider({ beforeSrc, afterSrc }) {
  const [pos, setPos] = useState(50)
  const containerRef = useRef(null)
  const dragging = useRef(false)

  const updatePos = useCallback((clientX) => {
    const rect = containerRef.current.getBoundingClientRect()
    const pct = ((clientX - rect.left) / rect.width) * 100
    setPos(Math.min(100, Math.max(0, pct)))
  }, [])

  const onMove = (e) => {
    if (!dragging.current) return
    const clientX = e.touches ? e.touches[0].clientX : e.clientX
    updatePos(clientX)
  }
  const startDrag = () => { dragging.current = true }
  const stopDrag = () => { dragging.current = false }

  return (
    <div
      ref={containerRef}
      className="relative w-full aspect-video rounded-card overflow-hidden select-none shadow-lift"
      onMouseMove={onMove}
      onMouseUp={stopDrag}
      onMouseLeave={stopDrag}
      onTouchMove={onMove}
      onTouchEnd={stopDrag}
    >
      <img src={afterSrc} alt="After" className="absolute inset-0 w-full h-full object-cover" draggable={false} />
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        <img src={beforeSrc} alt="Before" className="absolute inset-0 w-full h-full object-cover" draggable={false} />
      </div>
      <div className="absolute top-4 left-4 text-xs font-semibold px-3 py-1 rounded-full bg-white/80 backdrop-blur">Before</div>
      <div className="absolute top-4 right-4 text-xs font-semibold px-3 py-1 rounded-full bg-white/80 backdrop-blur">After</div>

      <div
        className="absolute top-0 bottom-0 w-1 bg-white cursor-ew-resize flex items-center justify-center"
        style={{ left: `calc(${pos}% - 2px)` }}
        onMouseDown={startDrag}
        onTouchStart={startDrag}
      >
        <div className="w-9 h-9 rounded-full bg-white shadow-lift flex items-center justify-center text-primary">
          <HiOutlineArrowsExpand size={18} />
        </div>
      </div>
    </div>
  )
}
