import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useUserStore } from '../../stores/useUserStore'

const options = [
  { emoji: '😑', label: '15min - 30min', value: '15-30' },
  { emoji: '🧠', label: '30min - 1hr', value: '30-60' },
  { emoji: '😌', label: '1hr - 2hr', value: '60-120' },
  { emoji: '⚡', label: 'More than 2hr', value: '120+' },
]

export default function VibeCheck() {
  const navigate = useNavigate()
  const [selected, setSelected] = useState('')
  const setOnboardingData = useUserStore((s) => s.setOnboardingData)

  const handleContinue = () => {
    setOnboardingData({ dailyScrollTime: selected })
    navigate('/onboarding/goal')
  }

  return (
    <div className="min-h-screen bg-[#EBEBF0] flex flex-col px-6 py-8">
      <button onClick={() => navigate(-1)} className="text-[#2D2B5E] text-2xl self-start mb-6">←</button>
      <h1 className="text-2xl font-black text-[#2D2B5E] mb-2">The Vibe Check</h1>
      <p className="text-gray-500 text-sm mb-6 leading-relaxed">
        Let's be real, how much time are we losing to the void?
      </p>
      <div className="flex flex-col gap-3 flex-1">
        {options.map((opt) => (
          <button
            key={opt.value}
            onClick={() => setSelected(opt.value)}
            className={`w-full bg-white rounded-2xl p-4 text-left flex items-center gap-3 shadow-sm border-2 transition-all ${
              selected === opt.value ? 'border-violet-600' : 'border-transparent'
            }`}
          >
            <span className="text-2xl">{opt.emoji}</span>
            <span className={`font-semibold text-gray-800 ${selected === opt.value ? 'font-bold' : ''}`}>
              {opt.label}
            </span>
          </button>
        ))}
      </div>
      <button
        onClick={handleContinue}
        disabled={!selected}
        className={`w-full py-4 rounded-full font-bold text-lg mt-6 transition-all ${
          selected ? 'bg-[#2D2B5E] text-white' : 'bg-gray-300 text-gray-400 cursor-not-allowed'
        }`}
      >
        Continue
      </button>
    </div>
  )
}
