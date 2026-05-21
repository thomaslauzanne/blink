import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import ActivityCard from '../../components/ActivityCard'
import SpeechBubble from '../../components/SpeechBubble'
import Blinky from '../../components/Blinky'
import { useSessionStore } from '../../stores/useSessionStore'
import type { Activity } from '../../stores/useSessionStore'

const QUIZ_ID = 'a1b2c3d4-e5f6-7890-abcd-ef1234567890'
const SKETCH_ID = 'b2c3d4e5-f6a7-8901-bcde-f12345678901'

const allActivities: (Activity & { emoji: string; circleColor: string; description: string })[] = [
  {
    id: QUIZ_ID,
    type: 'quiz',
    title: 'QUICK QUIZZ',
    description: 'Learn by challenging yourself on your favorite subjects.',
    duration_minutes: 5,
    intensity: 'MID',
    content: { emoji: '⚡' },
    fun_fact: '',
    emoji: '⚡',
    circleColor: 'bg-violet-100 text-violet-600',
  },
  {
    id: SKETCH_ID,
    type: 'sketch',
    title: 'QUICK SKETCH',
    description: 'Unleash your visual creativity. Doodle a simple object using only continuous lines.',
    duration_minutes: 3,
    intensity: 'LOW',
    content: { emoji: '✏️' },
    fun_fact: '',
    emoji: '✏️',
    circleColor: 'bg-blue-100 text-blue-500',
  },
  {
    id: 'word-001',
    type: 'word',
    title: 'LEARN A WORD',
    description: 'Expand your lexicon with one powerful word used in a unique context.',
    duration_minutes: 3,
    intensity: 'LOW',
    content: { emoji: '📖' },
    fun_fact: '',
    emoji: '📖',
    circleColor: 'bg-green-100 text-green-600',
  },
  {
    id: 'c3d4e5f6-a7b8-9012-cdef-123456789012',
    type: 'meditation',
    title: 'MINI MEDITATION',
    description: '60 seconds of focused breathing to reset your neural pathways.',
    duration_minutes: 1,
    intensity: 'LOW',
    content: { emoji: '⚙️' },
    fun_fact: '',
    emoji: '⚙️',
    circleColor: 'bg-orange-100 text-orange-500',
  },
]

export default function Pick() {
  const navigate = useNavigate()
  const setSelectedActivity = useSessionStore((s) => s.setSelectedActivity)
  const [selectedId, setSelectedId] = useState('')
  const [feed, setFeed] = useState(allActivities)

  const shuffle = () => setFeed([...feed].sort(() => Math.random() - 0.5))

  const handleConfirm = () => {
    const activity = feed.find((a) => a.id === selectedId)
    if (!activity) return
    setSelectedActivity(activity)
    if (activity.type === 'quiz') navigate(`/quiz/${activity.id}`)
    else if (activity.type === 'sketch') navigate(`/sketch/${activity.id}`)
    else navigate('/home')
  }

  return (
    <div className="min-h-screen bg-[#EBEBF0] flex flex-col px-6 py-8">
      {/* Header */}
      <div className="flex items-start justify-between mb-6">
        <div className="flex-1 pr-4">
          <SpeechBubble text="Pick a quick win based on your setup of the day !" tailSide="bottom-left" />
        </div>
        <Blinky size={64} />
      </div>

      <h2 className="text-xl font-black text-[#2D2B5E] mb-4">Pick an activity</h2>

      <div className="flex flex-col gap-3 flex-1">
        {feed.map((a) => (
          <ActivityCard
            key={a.id}
            emoji={a.emoji}
            title={a.title}
            description={a.description}
            circleColor={a.circleColor}
            selected={selectedId === a.id}
            onClick={() => setSelectedId(a.id)}
          />
        ))}
      </div>

      <button
        onClick={shuffle}
        className="w-full bg-white text-[#2D2B5E] py-3 rounded-full font-bold text-sm mt-4 shadow-sm flex items-center justify-center gap-2"
      >
        <span>🔄</span> Refresh Feed
      </button>

      <button
        onClick={handleConfirm}
        disabled={!selectedId}
        className={`w-full py-4 rounded-full font-bold text-lg mt-3 transition-all ${
          selectedId ? 'bg-[#2D2B5E] text-white' : 'bg-gray-300 text-gray-400 cursor-not-allowed'
        }`}
      >
        Confirm
      </button>
    </div>
  )
}
