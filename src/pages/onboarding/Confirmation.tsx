import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Blinky from '../../components/Blinky'
import SpeechBubble from '../../components/SpeechBubble'
import { supabase } from '../../lib/supabaseClient'
import { useUserStore } from '../../stores/useUserStore'

export default function Confirmation() {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const store = useUserStore()

  const handleStart = async () => {
    setLoading(true)
    try {
      const { data: { user } } = await supabase.auth.getUser()
      if (user) {
        await supabase.from('users_profiles').upsert({
          id: user.id,
          username: store.username || 'Friend',
          goal: store.goal,
          subjects: store.subjects,
          daily_scroll_time: store.dailyScrollTime,
        })
      }
    } catch {
      // Continue even if Supabase isn't configured
    } finally {
      setLoading(false)
      navigate('/home')
    }
  }

  return (
    <div className="min-h-screen bg-[#EBEBF0] flex flex-col px-6 py-8">
      <button onClick={() => navigate(-1)} className="text-[#2D2B5E] text-2xl self-start mb-4">←</button>
      <div className="flex-1 flex flex-col items-center justify-center gap-4">
        <SpeechBubble text="Perfect! Let's start winning!" className="w-full max-w-xs" />
        <div className="mt-4">
          <Blinky size={140} />
        </div>
      </div>
      <button
        onClick={handleStart}
        disabled={loading}
        className="w-full bg-[#2D2B5E] text-white py-4 rounded-full font-bold text-lg"
      >
        {loading ? 'Loading...' : "Let's go!"}
      </button>
    </div>
  )
}
