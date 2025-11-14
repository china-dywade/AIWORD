import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { User, UserPreferences, Word, PracticeRecord } from '@/types'

interface AuthState {
  user: User | null
  token: string | null
  isLoading: boolean
  error: string | null
  actions: {
    login: (email: string, password: string) => Promise<void>
    logout: () => void
    setUser: (user: User) => void
    setToken: (token: string) => void
  }
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      isLoading: false,
      error: null,
      actions: {
        login: async (email: string, password: string) => {
          set({ isLoading: true, error: null })
          try {
            // TODO: 实现实际的登录逻辑
            const mockUser: User = {
              id: '1',
              email,
              name: '学习者',
              cefrLevel: 'B1',
              createdAt: new Date(),
              updatedAt: new Date()
            }
            set({ user: mockUser, isLoading: false })
          } catch (error) {
            set({ error: '登录失败', isLoading: false })
          }
        },
        logout: () => {
          set({ user: null, token: null })
        },
        setUser: (user: User) => {
          set({ user })
        },
        setToken: (token: string) => {
          set({ token })
        }
      }
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({ 
        user: state.user, 
        token: state.token 
      })
    }
  )
)

interface LearningState {
  currentWord: Word | null
  practiceHistory: PracticeRecord[]
  dailyGoal: number
  todayProgress: number
  actions: {
    setCurrentWord: (word: Word) => void
    addPracticeRecord: (record: PracticeRecord) => void
    updateDailyProgress: (progress: number) => void
  }
}

export const useLearningStore = create<LearningState>()(
  persist(
    (set) => ({
      currentWord: null,
      practiceHistory: [],
      dailyGoal: 20,
      todayProgress: 0,
      actions: {
        setCurrentWord: (word: Word) => {
          set({ currentWord: word })
        },
        addPracticeRecord: (record: PracticeRecord) => {
          set((state) => ({
            practiceHistory: [record, ...state.practiceHistory],
            todayProgress: state.todayProgress + 1
          }))
        },
        updateDailyProgress: (progress: number) => {
          set({ todayProgress: progress })
        }
      }
    }),
    {
      name: 'learning-storage'
    }
  )
)

interface PreferencesState {
  preferences: UserPreferences
  actions: {
    updatePreferences: (preferences: Partial<UserPreferences>) => void
    resetPreferences: () => void
  }
}

const defaultPreferences: UserPreferences = {
  speechSpeed: 'normal',
  accent: 'us',
  hintLevel: 'normal',
  dailyGoal: 20,
  notifications: true
}

export const usePreferencesStore = create<PreferencesState>()(
  persist(
    (set) => ({
      preferences: defaultPreferences,
      actions: {
        updatePreferences: (preferences: Partial<UserPreferences>) => {
          set((state) => ({
            preferences: { ...state.preferences, ...preferences }
          }))
        },
        resetPreferences: () => {
          set({ preferences: defaultPreferences })
        }
      }
    }),
    {
      name: 'preferences-storage'
    }
  )
)