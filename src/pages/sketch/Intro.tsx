import { useNavigate, useParams } from 'react-router-dom'
import Blinky from '../../components/Blinky'

export default function SketchIntro() {
  const navigate = useNavigate()
  const { id } = useParams()

  return (
    <div className="min-h-screen bg-[#EBEBF0] flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between px-6 pt-8 pb-4">
        <button onClick={() => navigate(-1)} className="text-[#2D2B5E] text-2xl">←</button>
        <span className="font-bold text-[#2D2B5E]">✏️ Quick Sketch</span>
        <button onClick={() => navigate('/home')} className="text-gray-400 text-xl font-bold">✕</button>
      </div>

      {/* Card */}
      <div className="flex-1 flex flex-col px-6 justify-center">
        <div className="bg-white rounded-3xl shadow-sm p-8 flex flex-col items-center">
          <div className="relative mb-4">
            <span className="absolute -left-4 top-4 text-2xl">🖌️</span>
            <Blinky size={110} variant="blue" />
            <span className="absolute -right-4 top-4 text-2xl">🖌️</span>
          </div>
          <span className="bg-[#2D2B5E] text-white text-xs font-bold px-4 py-1.5 rounded-full mb-4">
            3 MIN DRAWING
          </span>
          <h2 className="text-2xl font-black text-[#2D2B5E] text-center mb-3 uppercase">
            Draw an Elephant 🐘
          </h2>
          <p className="text-gray-400 text-sm text-center leading-relaxed">
            Clear your mind, grab your stylus, and get ready to create!
          </p>
        </div>
      </div>

      <div className="px-6 pb-10 flex flex-col gap-3">
        <button
          onClick={() => navigate(`/sketch/${id}/draw`)}
          className="w-full bg-[#2D2B5E] text-white py-4 rounded-full font-bold text-lg"
        >
          Let's go !
        </button>
        <button
          onClick={() => navigate(-1)}
          className="w-full text-gray-400 font-medium text-sm py-2"
        >
          Not yet
        </button>
      </div>
    </div>
  )
}
