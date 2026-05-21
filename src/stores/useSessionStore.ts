import { create } from 'zustand'

export interface Activity {
  id: string
  type: string
  title: string
  duration_minutes: number
  intensity: string
  content: { emoji: string; description?: string }
  fun_fact: string
}

interface SessionState {
  location: string
  time: number | null
  vibe: string
  selectedActivity: Activity | null
  currentQuestion: number
  score: number
  xpEarned: number
  setLocation: (location: string) => void
  setTime: (time: number) => void
  setVibe: (vibe: string) => void
  setSelectedActivity: (activity: Activity) => void
  nextQuestion: () => void
  addScore: () => void
  addXp: (xp: number) => void
  resetSession: () => void
}

export const useSessionStore = create<SessionState>((set) => ({
  location: '',
  time: null,
  vibe: '',
  selectedActivity: null,
  currentQuestion: 0,
  score: 0,
  xpEarned: 0,
  setLocation: (location) => set({ location }),
  setTime: (time) => set({ time }),
  setVibe: (vibe) => set({ vibe }),
  setSelectedActivity: (activity) => set({ selectedActivity: activity }),
  nextQuestion: () => set((s) => ({ currentQuestion: s.currentQuestion + 1 })),
  addScore: () => set((s) => ({ score: s.score + 1 })),
  addXp: (xp) => set((s) => ({ xpEarned: s.xpEarned + xp })),
  resetSession: () =>
    set({ location: '', time: null, vibe: '', selectedActivity: null, currentQuestion: 0, score: 0, xpEarned: 0 }),
}))
