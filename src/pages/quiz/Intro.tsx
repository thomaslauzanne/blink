import { useNavigate, useParams } from 'react-router-dom'
import Blinky from '../../components/Blinky'

export default function QuizIntro() {
  const navigate = useNavigate()
  const { id } = useParams()

  return (
    <div className="min-h-screen bg-[#EBEBF0] flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between px-6 pt-8 pb-4">
        <button onClick={() => navigate(-1)} className="text-[#2D2B5E] text-2xl">←</button>
        <span className="font-bold text-[#2D2B5E]">⚡ Quick Quizz</span>
        <button onClick={() => navigate('/home')} className="text-gray-400 text-xl font-bold">✕</button>
      </div>

      {/* Card */}
      <div className="flex-1 flex flex-col px-6 justify-center">
        <div className="bg-white rounded-3xl shadow-sm p-8 flex flex-col items-center">
          <div className="relative mb-4">
            <Blinky size={110} />
            <span className="absolute -top-2 -right-2 text-2xl">✏️</span>
            <span className="absolute -top-2 -left-2 text-2xl">❓</span>
          </div>
          <span className="bg-[#2D2B5E] text-white text-xs font-bold px-4 py-1.5 rounded-full mb-4">
            5 MIN QUIZZ
          </span>
          <h2 className="text-2xl font-black text-[#2D2B5E] text-center mb-3">Egyptian Gods 🐪</h2>
          <p className="text-gray-400 text-sm text-center leading-relaxed">
            Test your knowledge and discover powerful myths in just a few minutes.
          </p>
        </div>
      </div>

      <div className="px-6 pb-10 flex flex-col gap-3">
        <button
          onClick={() => navigate(`/quiz/${id}/question`)}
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
