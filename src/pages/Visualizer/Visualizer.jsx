import { useRef, useState, useCallback, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  HiOutlineUpload, HiOutlineArrowLeft, HiOutlineDownload, HiOutlineSave,
  HiOutlineZoomIn, HiOutlineZoomOut, HiRefresh,
} from 'react-icons/hi'
import { FaUndo, FaRedo, FaPaintBrush, FaDrawPolygon, FaFillDrip } from 'react-icons/fa'
import Toolbar from './Toolbar.jsx'
import ColorPanel from './ColorPanel.jsx'
import CompareModal from './CompareModal.jsx'
import { floodFillPaint, brushPaint, polygonPaint } from '../../utils/paintEngine.js'
import { useHistory } from '../../hooks/useHistory.js'
import { useApp } from '../../context/AppContext.jsx'

export default function Visualizer() {
  const canvasRef = useRef(null)
  const fileInputRef = useRef(null)
  const containerRef = useRef(null)
  const [imageLoaded, setImageLoaded] = useState(false)
  const [originalSrc, setOriginalSrc] = useState(null)
  const [tool, setTool] = useState('fill') // fill | brush | polygon
  const [color, setColor] = useState('#3E6E8E')
  const [opacity, setOpacity] = useState(0.75)
  const [brushSize, setBrushSize] = useState(28)
  const [tolerance, setTolerance] = useState(32)
  const [zoom, setZoom] = useState(1)
  const [polygonPts, setPolygonPts] = useState([])
  const [showCompare, setShowCompare] = useState(false)
  const [isPainting, setIsPainting] = useState(false)
  const history = useHistory(25)
  const { saveProject } = useApp()
  const [savedMsg, setSavedMsg] = useState('')

  const getCtx = () => canvasRef.current?.getContext('2d', { willReadFrequently: true })

  const handleFile = (file) => {
    if (!file) return
    const reader = new FileReader()
    reader.onload = (e) => {
      const img = new Image()
      img.onload = () => {
        const canvas = canvasRef.current
        const maxW = 1100
        const scale = Math.min(1, maxW / img.width)
        canvas.width = img.width * scale
        canvas.height = img.height * scale
        const ctx = canvas.getContext('2d')
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height)
        setOriginalSrc(canvas.toDataURL())
        setImageLoaded(true)
        history.reset()
      }
      img.src = e.target.result
    }
    reader.readAsDataURL(file)
  }

  const pushHistory = () => {
    const ctx = getCtx()
    if (!ctx) return
    history.push(ctx.getImageData(0, 0, canvasRef.current.width, canvasRef.current.height))
  }

  const getCanvasCoords = (e) => {
    const canvas = canvasRef.current
    const rect = canvas.getBoundingClientRect()
    const clientX = e.touches ? e.touches[0].clientX : e.clientX
    const clientY = e.touches ? e.touches[0].clientY : e.clientY
    return {
      x: Math.round(((clientX - rect.left) / rect.width) * canvas.width),
      y: Math.round(((clientY - rect.top) / rect.height) * canvas.height),
    }
  }

  const onCanvasDown = (e) => {
    if (!imageLoaded) return
    const { x, y } = getCanvasCoords(e)
    const ctx = getCtx()

    if (tool === 'fill') {
      pushHistory()
      const imageData = ctx.getImageData(0, 0, canvasRef.current.width, canvasRef.current.height)
      floodFillPaint(imageData, x, y, color, opacity, tolerance)
      ctx.putImageData(imageData, 0, 0)
    } else if (tool === 'brush') {
      pushHistory()
      setIsPainting(true)
      const imageData = ctx.getImageData(0, 0, canvasRef.current.width, canvasRef.current.height)
      brushPaint(imageData, x, y, brushSize, color, opacity)
      ctx.putImageData(imageData, 0, 0)
    } else if (tool === 'polygon') {
      setPolygonPts((prev) => [...prev, { x, y }])
    }
  }

  const onCanvasMove = (e) => {
    if (!isPainting || tool !== 'brush') return
    const { x, y } = getCanvasCoords(e)
    const ctx = getCtx()
    const imageData = ctx.getImageData(0, 0, canvasRef.current.width, canvasRef.current.height)
    brushPaint(imageData, x, y, brushSize, color, opacity)
    ctx.putImageData(imageData, 0, 0)
  }

  const onCanvasUp = () => setIsPainting(false)

  const closePolygon = () => {
    if (polygonPts.length < 3) return
    pushHistory()
    const ctx = getCtx()
    const imageData = ctx.getImageData(0, 0, canvasRef.current.width, canvasRef.current.height)
    polygonPaint(imageData, polygonPts, color, opacity)
    ctx.putImageData(imageData, 0, 0)
    setPolygonPts([])
  }

  const undo = () => {
    const ctx = getCtx()
    const current = ctx.getImageData(0, 0, canvasRef.current.width, canvasRef.current.height)
    const prev = history.undo(current)
    if (prev) ctx.putImageData(prev, 0, 0)
  }
  const redo = () => {
    const ctx = getCtx()
    const current = ctx.getImageData(0, 0, canvasRef.current.width, canvasRef.current.height)
    const next = history.redo(current)
    if (next) ctx.putImageData(next, 0, 0)
  }
  const resetAll = () => {
    if (!originalSrc) return
    const img = new Image()
    img.onload = () => {
      const ctx = getCtx()
      ctx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height)
      ctx.drawImage(img, 0, 0, canvasRef.current.width, canvasRef.current.height)
      history.reset()
    }
    img.src = originalSrc
  }

  const downloadImage = () => {
    const canvas = canvasRef.current
    const link = document.createElement('a')
    link.download = 'smartpaint-design.png'
    link.href = canvas.toDataURL('image/png')
    link.click()
  }

  const handleSaveProject = () => {
    const canvas = canvasRef.current
    saveProject({ name: `Room Design ${new Date().toLocaleDateString()}`, thumbnail: canvas.toDataURL('image/jpeg', 0.7) })
    setSavedMsg('Design saved to your projects')
    setTimeout(() => setSavedMsg(''), 2500)
  }

  useEffect(() => {
    const handleKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'z') { e.preventDefault(); undo() }
      if ((e.metaKey || e.ctrlKey) && e.key === 'y') { e.preventDefault(); redo() }
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <div className="min-h-screen flex flex-col bg-slate-950">
      <header className="h-16 flex items-center justify-between px-6 border-b border-slate-800">
        <Link to="/" className="text-slate-300 hover:text-white flex items-center gap-2 text-sm font-medium">
          <HiOutlineArrowLeft /> Back
        </Link>
        <p className="text-white font-display font-semibold">Paint Visualizer</p>
        <div className="flex items-center gap-2">
          <button onClick={undo} disabled={!history.canUndo} className="p-2 rounded-lg text-slate-300 hover:bg-slate-800 disabled:opacity-30" aria-label="Undo"><FaUndo size={14} /></button>
          <button onClick={redo} disabled={!history.canRedo} className="p-2 rounded-lg text-slate-300 hover:bg-slate-800 disabled:opacity-30" aria-label="Redo"><FaRedo size={14} /></button>
          <button onClick={resetAll} className="p-2 rounded-lg text-slate-300 hover:bg-slate-800" aria-label="Reset"><HiRefresh size={18} /></button>
        </div>
      </header>

      <div className="flex-1 flex flex-col lg:flex-row">
        <Toolbar tool={tool} setTool={setTool} brushSize={brushSize} setBrushSize={setBrushSize} tolerance={tolerance} setTolerance={setTolerance} polygonActive={polygonPts.length > 0} closePolygon={closePolygon} />

        <div ref={containerRef} className="flex-1 flex items-center justify-center p-6 relative overflow-auto">
          {!imageLoaded && (
            <button
              onClick={() => fileInputRef.current.click()}
              className="border-2 border-dashed border-slate-700 rounded-card w-full max-w-xl aspect-video flex flex-col items-center justify-center gap-4 text-slate-400 hover:border-primary hover:text-primary transition-colors"
            >
              <HiOutlineUpload size={40} />
              <p className="font-medium">Click to upload a room photo</p>
              <p className="text-xs">JPG, PNG, or WEBP up to 15MB</p>
            </button>
          )}
          <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={(e) => handleFile(e.target.files[0])} />

          <motion.div style={{ transform: `scale(${zoom})` }} className="transition-transform origin-center" animate={{ opacity: imageLoaded ? 1 : 0 }}>
            <canvas
              ref={canvasRef}
              className={`rounded-card shadow-lift max-w-full ${imageLoaded ? 'block' : 'hidden'} ${tool === 'brush' ? 'cursor-crosshair' : tool === 'polygon' ? 'cursor-copy' : 'cursor-pointer'}`}
              onMouseDown={onCanvasDown}
              onMouseMove={onCanvasMove}
              onMouseUp={onCanvasUp}
              onMouseLeave={onCanvasUp}
              onTouchStart={onCanvasDown}
              onTouchMove={onCanvasMove}
              onTouchEnd={onCanvasUp}
            />
          </motion.div>

          {imageLoaded && (
            <div className="absolute bottom-6 right-6 flex flex-col gap-2 bg-slate-900/80 backdrop-blur rounded-card p-2">
              <button onClick={() => setZoom((z) => Math.min(2, z + 0.15))} className="p-2 text-slate-300 hover:text-white" aria-label="Zoom in"><HiOutlineZoomIn size={18} /></button>
              <button onClick={() => setZoom((z) => Math.max(0.5, z - 0.15))} className="p-2 text-slate-300 hover:text-white" aria-label="Zoom out"><HiOutlineZoomOut size={18} /></button>
            </div>
          )}
        </div>

        <ColorPanel
          color={color} setColor={setColor}
          opacity={opacity} setOpacity={setOpacity}
          disabled={!imageLoaded}
        />
      </div>

      {imageLoaded && (
        <div className="border-t border-slate-800 bg-slate-900 px-6 py-4 flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs text-slate-400">
            {tool === 'fill' && 'Click a wall area to fill it with the selected color.'}
            {tool === 'brush' && 'Click and drag to paint freehand.'}
            {tool === 'polygon' && `Click to add points (${polygonPts.length}), then Close Shape.`}
          </p>
          <div className="flex items-center gap-3">
            {savedMsg && <span className="text-xs text-emerald-400 font-medium">{savedMsg}</span>}
            <button onClick={() => setShowCompare(true)} className="btn-secondary py-2 px-4 text-sm">Compare</button>
            <button onClick={handleSaveProject} className="btn-secondary py-2 px-4 text-sm"><HiOutlineSave /> Save Design</button>
            <button onClick={downloadImage} className="btn-primary py-2 px-4 text-sm"><HiOutlineDownload /> Download</button>
          </div>
        </div>
      )}

      {showCompare && originalSrc && (
        <CompareModal
          afterSrc={canvasRef.current?.toDataURL()}
          beforeSrc={originalSrc}
          onClose={() => setShowCompare(false)}
        />
      )}
    </div>
  )
}
