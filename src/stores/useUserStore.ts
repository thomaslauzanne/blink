import { create } from 'zustand'

interface UserState {
  username: string
  goal: string
  subjects: string[]
  dailyScrollTime: string
  locationPreference: string
  streak: number
  totalXp: number
  sessionCompleted: boolean
  timeSavedToday: number
  setOnboardingData: (data: Partial<Omit<UserState, 'setOnboardingData' | 'completeSession' | 'resetSession' | 'setStreak'>>) => void
  setStreak: (streak: number) => void
  completeSession: (timeSaved: number, xp: number) => void
  resetSession: () => void
}

export const useUserStore = create<UserState>((set) => ({
  username: '',
  goal: '',
  subjects: [],
  dailyScrollTime: '',
  locationPreference: '',
  streak: 0,
  totalXp: 0,
  sessionCompleted: false,
  timeSavedToday: 0,
  setOnboardingData: (data) => set((s) => ({ ...s, ...data })),
  setStreak: (streak) => set({ streak }),
  completeSession: (timeSaved, xp) =>
    set((s) => ({
      sessionCompleted: true,
      timeSavedToday: s.timeSavedToday + timeSaved,
      totalXp: s.totalXp + xp,
      streak: s.streak + 1,
    })),
  resetSession: () => set({ sessionCompleted: false }),
}))
