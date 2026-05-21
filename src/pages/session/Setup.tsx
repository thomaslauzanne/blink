import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useSessionStore } from '../../stores/useSessionStore'

const times = [3, 5, 10]

const vibes = [
  {
    id: 'MICRO_LEARNING',
    label: 'MICRO LEARNING',
    description: 'Learn via small games',
    badge: 'MID',
    badgeColor: 'bg-violet-600',
    emoji: '⚡',
  },
  {
    id: 'UNWIND',
    label: 'UNWIND',
    description: 'Take a calm moment',
    badge: 'LOW',
    badgeColor: 'bg-blue-400',
    emoji: '🌿',
  },
  {
    id: 'FOCUS',
    label: 'FOCUS',
    description: 'Deep work session',
    badge: 'HARD',
    badgeColor: 'bg-orange-400',
    emoji: '📖',
  },
]

export default function Setup() {
  const navigate = useNavigate()
  const { location, setTime, setVibe } = useSessionStore()
  const [selectedTime, setSelectedTime] = useState<number | null>(null)
  const [selectedVibe, setSelectedVibe] = useState('')

  const today = new Date().toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })
  const canContinue = selectedTime !== null && selectedVibe !== ''

  const handleNext = () => {
    if (!canContinue) return
    setTime(selectedTime!)
    setVibe(selectedVibe)
    navigate('/session/pick')
  }

  return (
    <div className="min-h-screen bg-[#EBEBF0] flex flex-col px-6 py-8">
      <div className="mb-6">
        <p className="text-xs font-bold text-gray-400 tracking-widest uppercase">Session Setup</p>
        <p className="text-sm text-gray-400">{today}</p>
      </div>

      {/* Location status */}
      <p className="text-xs font-bold text-gray-400 tracking-widest uppercase mb-2">WHAT'S YOUR STATUS ?</p>
      <div className="bg-white rounded-2xl p-4 shadow-sm flex items-center justify-between mb-5">
        <span className="font-black text-[#2D2B5E]">{location || '—'}</span>
        <button onClick={() => navigate('/session/location')} className="text-gray-400 text-sm">✏️</button>
      </div>

      {/* Time */}
      <p className="text-xs font-bold text-gray-400 tracking-widest uppercase mb-2">HOW MUCH TIME DO YOU HAVE ?</p>
      <div className="flex gap-3 mb-5">
        {times.map((t) => (
          <button
            key={t}
            onClick={() => setSelectedTime(t)}
            className={`flex-1 bg-white rounded-2xl py-4 font-black text-sm shadow-sm border-2 transition-all ${
              selectedTime === t ? 'border-violet-600 text-violet-600' : 'border-transparent text-[#2D2B5E]'
            }`}
          >
            {t} MIN
          </button>
        ))}
      </div>

      {/* Vibe */}
      <p className="text-xs font-bold text-gray-400 tracking-widest uppercase mb-2">WHAT'S YOUR VIBE ?</p>
      <div className="flex flex-col gap-3 flex-1">
        {vibes.map((v) => (
          <button
            key={v.id}
            onClick={() => setSelectedVibe(v.id)}
            className={`w-full bg-white rounded-2xl p-4 text-left flex items-center gap-4 shadow-sm border-2 transition-all ${
              selectedVibe === v.id ? 'border-violet-600' : 'border-transparent'
            }`}
          >
            <span className="text-2xl">{v.emoji}</span>
            <div className="flex-1">
              <p className="font-black text-sm text-[#2D2B5E]">{v.label}</p>
              <p className="text-xs text-gray-400">{v.description}</p>
            </div>
            <span className={`${v.badgeColor} text-white text-xs font-bold px-2 py-0.5 rounded-full`}>
              {v.badge}
            </span>
          </button>
        ))}
      </div>

      <button
        onClick={handleNext}
        disabled={!canContinue}
        className={`w-full py-4 rounded-full font-bold text-lg mt-6 transition-all ${
          canContinue ? 'bg-[#2D2B5E] text-white' : 'bg-gray-300 text-gray-400 cursor-not-allowed'
        }`}
      >
        Suivant
      </button>
    </div>
  )
}
