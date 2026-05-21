import { useRef, useState, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { useSessionStore } from '../../stores/useSessionStore'
import { useUserStore } from '../../stores/useUserStore'
import Timer from '../../components/Timer'

const COLORS = ['#FFFFFF', '#1E1B4B', '#FBBF24', '#93C5FD', '#4ADE80', '#F87171']

export default function SketchDraw() {
  const navigate = useNavigate()
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [isDrawing, setIsDrawing] = useState(false)
  const [color, setColor] = useState('#1E1B4B')
  const [undoStack, setUndoStack] = useState<ImageData[]>([])
  const [redoStack, setRedoStack] = useState<ImageData[]>([])
  const lastPos = useRef<{ x: number; y: number } | null>(null)

  const { selectedActivity, resetSession } = useSessionStore()
  const { completeSession } = useUserStore()

  const ctx = () => canvasRef.current?.getContext('2d') ?? null

  const saveSnapshot = useCallback(() => {
    const c = canvasRef.current
    const g = ctx()
    if (!c || !g) return
    setUndoStack((s) => [...s.slice(-30), g.getImageData(0, 0, c.width, c.height)])
    setRedoStack([])
  }, [])

  const undo = () => {
    const c = canvasRef.current
    const g = ctx()
    if (!c || !g || undoStack.length === 0) return
    setRedoStack((s) => [...s, g.getImageData(0, 0, c.width, c.height)])
    g.putImageData(undoStack[undoStack.length - 1], 0, 0)
    setUndoStack((s) => s.slice(0, -1))
  }

  const redo = () => {
    const c = canvasRef.current
    const g = ctx()
    if (!c || !g || redoStack.length === 0) return
    setUndoStack((s) => [...s, g.getImageData(0, 0, c.width, c.height)])
    g.putImageData(redoStack[redoStack.length - 1], 0, 0)
    setRedoStack((s) => s.slice(0, -1))
  }

  const clearCanvas = () => {
    const c = canvasRef.current
    const g = ctx()
    if (!c || !g) return
    saveSnapshot()
    g.clearRect(0, 0, c.width, c.height)
  }

  const getPos = (e: React.MouseEvent | React.TouchEvent) => {
    const c = canvasRef.current
    if (!c) return null
    const rect = c.getBoundingClientRect()
    const sx = c.width / rect.width
    const sy = c.height / rect.height
    if ('touches' in e) {
      const t = e.touches[0]
      return { x: (t.clientX - rect.left) * sx, y: (t.clientY - rect.top) * sy }
    }
    return { x: (e.clientX - rect.left) * sx, y: (e.clientY - rect.top) * sy }
  }

  const startDraw = (e: React.MouseEvent | React.TouchEvent) => {
    e.preventDefault()
    saveSnapshot()
    const pos = getPos(e)
    if (!pos) return
    setIsDrawing(true)
    lastPos.current = pos
    const g = ctx()
    if (g) {
      g.beginPath()
      g.arc(pos.x, pos.y, 2, 0, Math.PI * 2)
      g.fillStyle = color
      g.fill()
    }
  }

  const draw = (e: React.MouseEvent | React.TouchEvent) => {
    e.preventDefault()
    if (!isDrawing || !lastPos.current) return
    const pos = getPos(e)
    if (!pos) return
    const g = ctx()
    if (!g) return
    g.beginPath()
    g.moveTo(lastPos.current.x, lastPos.current.y)
    g.lineTo(pos.x, pos.y)
    g.strokeStyle = color
    g.lineWidth = 4
    g.lineCap = 'round'
    g.lineJoin = 'round'
    g.stroke()
    lastPos.current = pos
  }

  const stopDraw = () => {
    setIsDrawing(false)
    lastPos.current = null
  }

  const handleSave = () => {
    const c = canvasRef.current
    if (!c) return
    const tmp = document.createElement('canvas')
    tmp.width = c.width
    tmp.height = c.height
    const g = tmp.getContext('2d')!
    g.fillStyle = 'white'
    g.fillRect(0, 0, tmp.width, tmp.height)
    g.drawImage(c, 0, 0)
    const a = document.createElement('a')
    a.download = 'sketch.png'
    a.href = tmp.toDataURL()
    a.click()
  }

  const handleDone = () => {
    const timeSaved = selectedActivity?.duration_minutes ?? 3
    completeSession(timeSaved, 30)
    resetSession()
    navigate('/home')
  }

  return (
    <div className="min-h-screen bg-[#EBEBF0] flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between px-6 pt-10 pb-2">
        <button onClick={() => navigate(-1)} className="text-[#2D2B5E] text-2xl">←</button>
        <span className="font-bold text-[#2D2B5E]">✏️ Quick Sketch</span>
        <button onClick={() => navigate('/home')} className="text-gray-400 text-xl font-bold">✕</button>
      </div>

      {/* Timer */}
      <div className="flex justify-center pb-3">
        <span className="bg-[#2D2B5E] text-white px-5 py-2 rounded-full font-bold text-base flex items-center gap-2">
          ⏱ <Timer seconds={180} onExpire={handleDone} />
        </span>
      </div>

      {/* Canvas */}
      <div className="px-4 flex-1 flex flex-col min-h-0">
        <div
          className="bg-white rounded-3xl overflow-hidden shadow-sm flex-1"
          style={{
            backgroundImage: 'radial-gradient(circle, #d1d5db 1.5px, transparent 1.5px)',
            backgroundSize: '18px 18px',
          }}
        >
          <canvas
            ref={canvasRef}
            width={740}
            height={900}
            className="w-full h-full touch-none cursor-crosshair"
            style={{ display: 'block' }}
            onMouseDown={startDraw}
            onMouseMove={draw}
            onMouseUp={stopDraw}
            onMouseLeave={stopDraw}
            onTouchStart={startDraw}
            onTouchMove={draw}
            onTouchEnd={stopDraw}
          />
        </div>
      </div>

      {/* Toolbar */}
      <div className="px-6 pt-4 flex justify-center gap-4">
        <button onClick={handleSave} className="w-11 h-11 bg-white rounded-full shadow-sm flex items-center justify-center text-lg border border-gray-100">
          🖼️
        </button>
        <button onClick={clearCanvas} className="w-11 h-11 bg-white rounded-full shadow-sm flex items-center justify-center text-lg border border-gray-100">
          🗑️
        </button>
        <button onClick={undo} disabled={undoStack.length === 0} className="w-11 h-11 bg-white rounded-full shadow-sm flex items-center justify-center text-lg border border-gray-100 disabled:opacity-40">
          ↩️
        </button>
        <button onClick={redo} disabled={redoStack.length === 0} className="w-11 h-11 bg-white rounded-full shadow-sm flex items-center justify-center text-lg border border-gray-100 disabled:opacity-40">
          ↪️
        </button>
      </div>

      {/* Color picker */}
      <div className="px-6 pt-3 pb-2 flex justify-center gap-3">
        {COLORS.map((c) => (
          <button
            key={c}
            onClick={() => setColor(c)}
            className="w-10 h-10 rounded-full shadow-sm transition-transform"
            style={{
              backgroundColor: c,
              border: color === c ? '3px solid #2D2B5E' : '2px solid #e5e7eb',
              transform: color === c ? 'scale(1.15)' : 'scale(1)',
            }}
          />
        ))}
      </div>

      {/* Done */}
      <div className="px-6 pb-8 pt-2">
        <button onClick={handleDone} className="w-full bg-[#2D2B5E] text-white py-4 rounded-full font-bold text-lg">
          Done
        </button>
      </div>
    </div>
  )
}
