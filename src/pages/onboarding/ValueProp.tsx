import { useNavigate } from 'react-router-dom'
import Blinky from '../../components/Blinky'
import SpeechBubble from '../../components/SpeechBubble'

export default function ValueProp() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-[#EBEBF0] flex flex-col px-6 py-8">
      <button onClick={() => navigate(-1)} className="text-[#2D2B5E] text-2xl self-start mb-4">←</button>
      <div className="flex-1 flex flex-col items-center justify-center gap-4">
        <SpeechBubble
          text="Turn your small moments into something useful, fun, or meaningful."
          className="w-full max-w-xs"
        />
        <div className="mt-4">
          <Blinky size={140} />
        </div>
      </div>
      <button
        onClick={() => navigate('/onboarding/social-proof')}
        className="w-full bg-[#2D2B5E] text-white py-4 rounded-full font-bold text-lg"
      >
        Let's go !
      </button>
    </div>
  )
}
