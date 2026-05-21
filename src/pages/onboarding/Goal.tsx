import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useUserStore } from '../../stores/useUserStore'

const goals = [
  { emoji: '😑', label: 'Limit Doomscrolling', value: 'limit_doomscrolling' },
  { emoji: '🧠', label: 'Learn something', value: 'learn' },
  { emoji: '😌', label: 'Relax my mind', value: 'relax' },
  { emoji: '⚡', label: 'Boost my energy', value: 'energy' },
  { emoji: '🎯', label: 'Stay focused', value: 'focus' },
  { emoji: '🎮', label: 'Have Fun', value: 'fun' },
]

export default function Goal() {
  const navigate = useNavigate()
  const [selected, setSelected] = useState('')
  const setOnboardingData = useUserStore((s) => s.setOnboardingData)

  const handleContinue = () => {
    setOnboardingData({ goal: selected })
    navigate('/onboarding/subjects')
  }

  return (
    <div className="min-h-screen bg-[#EBEBF0] flex flex-col px-6 py-8">
      <button onClick={() => navigate(-1)} className="text-[#2D2B5E] text-2xl self-start mb-6">←</button>
      <h1 className="text-2xl font-black text-[#2D2B5E] mb-6">What's your goal?</h1>
      <div className="flex flex-col gap-3 flex-1">
        {goals.map((g) => (
          <button
            key={g.value}
            onClick={() => setSelected(g.value)}
            className={`w-full bg-white rounded-2xl p-4 text-left flex items-center gap-3 shadow-sm border-2 transition-all ${
              selected === g.value ? 'border-[#2D2B5E]' : 'border-transparent'
            }`}
          >
            <span className="text-2xl">{g.emoji}</span>
            <span className={`text-gray-800 ${selected === g.value ? 'font-bold' : 'font-semibold'}`}>
              {g.label}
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
