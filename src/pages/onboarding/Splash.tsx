import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import Blinky from '../../components/Blinky'

export default function Splash() {
  const navigate = useNavigate()

  useEffect(() => {
    const t = setTimeout(() => navigate('/onboarding/intro'), 1500)
    return () => clearTimeout(t)
  }, [navigate])

  return (
    <div className="min-h-screen bg-[#EBEBF0] flex flex-col items-center justify-center">
      <div className="bg-violet-600 rounded-[32px] p-8 shadow-2xl">
        <Blinky size={120} variant="logo" />
      </div>
      <p className="mt-5 text-3xl font-black text-[#2D2B5E] tracking-tight">Blink</p>
    </div>
  )
}
