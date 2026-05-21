import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useSessionStore } from '../../stores/useSessionStore'

const locations = [
  { id: 'SITTING', label: 'SITTING', subtitle: 'Focus mode', emoji: '🪑', color: 'bg-violet-100 text-violet-600' },
  { id: 'STANDING', label: 'STANDING', subtitle: 'Easy mode', emoji: '🧍', color: 'bg-green-100 text-green-600' },
  { id: 'COMMUTING', label: 'COMMUTING', subtitle: 'Consumption vibe', emoji: '🚌', color: 'bg-orange-100 text-orange-500' },
  { id: 'QUIET', label: 'QUIET SPACE', subtitle: 'Focus on harder tasks', emoji: '🔕', color: 'bg-pink-100 text-pink-500' },
]

export default function Location() {
  const navigate = useNavigate()
  const [selected, setSelected] = useState('')
  const setLocation = useSessionStore((s) => s.setLocation)

  const today = new Date().toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })

  const handleNext = () => {
    setLocation(selected)
    navigate('/session/setup')
  }

  return (
    <div className="min-h-screen bg-[#EBEBF0] flex flex-col px-6 py-8">
      <div className="mb-6">
        <p className="text-xs font-bold text-gray-400 tracking-widest uppercase">Session Setup</p>
        <p className="text-sm text-gray-400">{today}</p>
      </div>
      <h2 className="text-xl font-black text-[#2D2B5E] mb-1">WHERE ARE YOU ?</h2>
      <p className="text-gray-400 text-sm mb-6 leading-relaxed">
        We'll pick the perfect win based on your vibe.
      </p>
      <div className="flex flex-col gap-3 flex-1">
        {locations.map((loc) => (
          <button
            key={loc.id}
            onClick={() => setSelected(loc.id)}
            className={`w-full bg-white rounded-2xl p-4 text-left flex items-center gap-4 shadow-sm border-2 transition-all ${
              selected === loc.id ? 'border-violet-600' : 'border-transparent'
            }`}
          >
            <div className={`w-12 h-12 rounded-full flex items-center justify-center text-2xl flex-shrink-0 ${loc.color}`}>
              {loc.emoji}
            </div>
            <div>
              <p className={`font-black text-sm ${loc.color.split(' ')[1]}`}>{loc.label}</p>
              <p className="text-gray-400 text-xs">{loc.subtitle}</p>
            </div>
          </button>
        ))}
      </div>
      <button
        onClick={handleNext}
        disabled={!selected}
        className={`w-full py-4 rounded-full font-bold text-lg mt-6 transition-all ${
          selected ? 'bg-[#2D2B5E] text-white' : 'bg-gray-300 text-gray-400 cursor-not-allowed'
        }`}
      >
        Suivant
      </button>
    </div>
  )
}
