import { useNavigate } from 'react-router-dom'
import Blinky from '../components/Blinky'
import SpeechBubble from '../components/SpeechBubble'
import BottomNav from '../components/BottomNav'
import { useUserStore } from '../stores/useUserStore'
import { useSessionStore } from '../stores/useSessionStore'

export default function Home() {
  const navigate = useNavigate()
  const { username, streak, sessionCompleted, timeSavedToday, resetSession } = useUserStore()
  const resetSess = useSessionStore((s) => s.resetSession)

  const handleKeepWinning = () => {
    resetSession()
    resetSess()
    navigate('/session/location')
  }

  return (
    <div className="min-h-screen bg-[#EBEBF0] flex flex-col pb-24">
      {/* Top bar */}
      <div className="flex items-center justify-between px-6 pt-10 pb-4">
        <h1 className="text-2xl font-black text-[#2D2B5E]">
          Hello {username || 'Friend'}
        </h1>
        <div className="flex items-center gap-1 bg-violet-600 text-white px-3 py-1.5 rounded-full text-sm font-bold">
          <span>⚡</span>
          <span>{streak}</span>
        </div>
      </div>

      {/* Mascot area */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 gap-4">
        <div className="w-full max-w-xs">
          <SpeechBubble
            text={
              sessionCompleted
                ? 'Well done ! You won 🎉'
                : 'Ready to transform your doomscrolling time into meaningful moments!'
            }
          />
        </div>
        <div className="mt-2">
          <Blinky size={150} />
        </div>

        {sessionCompleted && (
          <div className="bg-white rounded-2xl shadow-sm p-5 w-full max-w-xs text-center mt-2">
            <p className="text-xs font-bold text-gray-400 tracking-widest uppercase mb-1">
              Total time saved today
            </p>
            <p className="text-5xl font-black text-[#2D2B5E]">{timeSavedToday}</p>
            <p className="text-sm font-bold text-gray-400 tracking-widest">MIN</p>
          </div>
        )}
      </div>

      {/* Bottom CTA */}
      <div className="px-6 pb-4">
        <p className="text-violet-600 text-xs font-bold tracking-widest uppercase text-center mb-1">
          Ready to start?
        </p>
        <h2 className="text-xl font-black text-[#2D2B5E] text-center mb-1">Hello, Quick Winner!</h2>
        <p className="text-gray-400 text-sm text-center mb-5">Turn your spare minutes into small wins.</p>
        <button
          onClick={sessionCompleted ? handleKeepWinning : () => navigate('/session/location')}
          className="w-full bg-[#2D2B5E] text-white py-4 rounded-full font-bold text-lg"
        >
          {sessionCompleted ? 'Keep winning !' : "Let's go !"}
        </button>
      </div>

      <BottomNav />
    </div>
  )
}
