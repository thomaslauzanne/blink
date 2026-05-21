import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useUserStore } from '../../stores/useUserStore'

export default function Subjects() {
  const navigate = useNavigate()
  const [subjects, setSubjects] = useState([''])
  const setOnboardingData = useUserStore((s) => s.setOnboardingData)

  const updateSubject = (i: number, val: string) => {
    const updated = [...subjects]
    updated[i] = val
    setSubjects(updated)
  }

  const addField = () => setSubjects([...subjects, ''])

  const hasInput = subjects.some((s) => s.trim() !== '')

  const handleContinue = () => {
    setOnboardingData({ subjects: subjects.filter((s) => s.trim() !== '') })
    navigate('/onboarding/confirmation')
  }

  return (
    <div className="min-h-screen bg-[#EBEBF0] flex flex-col px-6 py-8">
      <button onClick={() => navigate(-1)} className="text-[#2D2B5E] text-2xl self-start mb-6">←</button>
      <h1 className="text-2xl font-black text-[#2D2B5E] mb-2">What's your favorite subjects?</h1>
      <p className="text-gray-500 text-sm mb-6 leading-relaxed">
        We will tailor your experience to this theme. You can write everything — we will make it work!
      </p>
      <div className="flex flex-col gap-3 flex-1">
        {subjects.map((sub, i) => (
          <div key={i} className="bg-white rounded-2xl shadow-sm overflow-hidden">
            <input
              type="text"
              value={sub}
              onChange={(e) => updateSubject(i, e.target.value)}
              placeholder={`Subject ${i + 1}`}
              className="w-full px-4 py-4 text-gray-800 font-medium outline-none bg-transparent placeholder-gray-300"
            />
          </div>
        ))}
        <button
          onClick={addField}
          className="w-full bg-white rounded-2xl py-4 text-violet-600 font-bold text-xl shadow-sm border-2 border-dashed border-violet-200"
        >
          +
        </button>
      </div>
      <button
        onClick={handleContinue}
        disabled={!hasInput}
        className={`w-full py-4 rounded-full font-bold text-lg mt-6 transition-all ${
          hasInput ? 'bg-[#2D2B5E] text-white' : 'bg-gray-300 text-gray-400 cursor-not-allowed'
        }`}
      >
        Continue
      </button>
    </div>
  )
}
