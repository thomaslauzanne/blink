import { useNavigate } from 'react-router-dom'
import Blinky from '../../components/Blinky'

const bubbles = [
  { emoji: '🌿', label: 'Wellness', bg: 'bg-green-100' },
  { emoji: '📚', label: 'Learn', bg: 'bg-blue-100' },
  { emoji: '⚡', label: 'Energy', bg: 'bg-orange-100' },
]

export default function SocialProof() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-[#EBEBF0] flex flex-col px-6 py-8">
      <button onClick={() => navigate(-1)} className="text-[#2D2B5E] text-2xl self-start mb-4">←</button>
      <div className="flex-1 flex flex-col items-center justify-center">
        <div className="flex gap-4 mb-8">
          {bubbles.map((b) => (
            <div
              key={b.label}
              className={`w-16 h-16 rounded-full ${b.bg} flex items-center justify-center text-2xl shadow-sm`}
            >
              {b.emoji}
            </div>
          ))}
        </div>
        <Blinky size={120} />
        <h1 className="text-3xl font-black text-[#2D2B5E] text-center mt-6 mb-3">You'll fit right in</h1>
        <p className="text-gray-500 text-center text-sm leading-relaxed max-w-xs">
          Millions are already making better use of their time. Now it's your turn.
        </p>
      </div>
      <button
        onClick={() => navigate('/onboarding/vibe-check')}
        className="w-full bg-[#2D2B5E] text-white py-4 rounded-full font-bold text-lg"
      >
        Continue
      </button>
    </div>
  )
}
