import { useState, useEffect } from 'react'

interface TimerProps {
  seconds: number
  onExpire?: () => void
}

export default function Timer({ seconds, onExpire }: TimerProps) {
  const [remaining, setRemaining] = useState(seconds)

  useEffect(() => {
    setRemaining(seconds)
  }, [seconds])

  useEffect(() => {
    if (remaining <= 0) {
      onExpire?.()
      return
    }
    const id = setInterval(() => setRemaining((r) => r - 1), 1000)
    return () => clearInterval(id)
  }, [remaining, onExpire])

  const mins = Math.floor(remaining / 60)
  const secs = remaining % 60
  return (
    <span>
      {mins}:{secs.toString().padStart(2, '0')}
    </span>
  )
}
