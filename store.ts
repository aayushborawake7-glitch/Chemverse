'use client'

import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { SavedItem } from './types'
import type { ViewId } from '@/components/chemverse/nav'
import type { ChemMode } from './chem/modes'

interface ChallengeStats {
  points: number
  streak: number
  completed: string[] // challenge ids
  badges: string[]
  lastPlayed?: string
}

interface AppState {
  activeView: ViewId
  setActiveView: (v: ViewId) => void

  // ChemVerse Universe mode selector (8 modes)
  mode: ChemMode
  setMode: (m: ChemMode) => void

  // shared context — current molecule for tutor grounding + cross-view carry
  contextSmiles: string | null
  contextName: string | null
  contextReaction?: string | null
  contextLab?: string | null
  setContext: (smiles: string | null, name?: string | null) => void
  setContextReaction: (name: string | null) => void
  setContextLab: (name: string | null) => void

  savedItems: SavedItem[]
  saveItem: (item: SavedItem) => void
  removeItem: (id: string) => void
  updateItem: (id: string, patch: Partial<SavedItem>) => void
  isSaved: (key: string) => boolean
  clearAll: () => void

  // dashboard counters (incremented on actions)
  stats: {
    moleculesCreated: number
    moleculesValidated: number
    reactionsExplored: number
    generatedCount: number
    reportsExported: number
  }
  incStat: (k: keyof AppState['stats']) => void

  // safety flags log (admin page)
  safetyFlags: { id: string; date: string; input: string; verdict: string; flags: string[] }[]
  logSafety: (entry: { input: string; verdict: string; flags: string[] }) => void

  // challenges + viral loop
  challengeStats: ChallengeStats
  awardChallenge: (points: number, challengeId: string, badge?: string) => void
  resetChallenges: () => void

  // recent work (for command center)
  recentWork: { id: string; type: string; label: string; view: ViewId; date: string }[]
  logRecent: (entry: { type: string; label: string; view: ViewId }) => void
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      activeView: 'command',
      setActiveView: (v) => set({ activeView: v }),

      mode: 'student',
      setMode: (m) => set({ mode: m }),

      contextSmiles: null,
      contextName: null,
      contextReaction: null,
      contextLab: null,
      setContext: (smiles, name = null) =>
        set({ contextSmiles: smiles, contextName: name }),
      setContextReaction: (name) => set({ contextReaction: name }),
      setContextLab: (name) => set({ contextLab: name }),

      savedItems: [],
      saveItem: (item) =>
        set((s) => {
          const exists = s.savedItems.some(
            (x) =>
              (item.type === 'molecule' &&
                x.type === 'molecule' &&
                x.name.toLowerCase() === item.name.toLowerCase() &&
                (x.formula ?? '') === (item.formula ?? '')) ||
              (item.type === 'generated' &&
                x.type === 'generated' &&
                (x.smiles ?? '') === (item.smiles ?? '')) ||
              x.id === item.id
          )
          if (exists) return s
          return { savedItems: [item, ...s.savedItems] }
        }),
      removeItem: (id) =>
        set((s) => ({ savedItems: s.savedItems.filter((x) => x.id !== id) })),
      updateItem: (id, patch) =>
        set((s) => ({
          savedItems: s.savedItems.map((x) =>
            x.id === id ? { ...x, ...patch } : x
          ),
        })),
      isSaved: (key) =>
        get().savedItems.some(
          (x) => `${x.type}:${x.name.toLowerCase()}` === key.toLowerCase()
        ),
      clearAll: () => set({ savedItems: [] }),

      stats: {
        moleculesCreated: 0,
        moleculesValidated: 0,
        reactionsExplored: 0,
        generatedCount: 0,
        reportsExported: 0,
      },
      incStat: (k) =>
        set((s) => ({ stats: { ...s.stats, [k]: s.stats[k] + 1 } })),

      safetyFlags: [],
      logSafety: (entry) =>
        set((s) => ({
          safetyFlags: [
            {
              id: `sf-${Date.now()}`,
              date: new Date().toISOString(),
              input: entry.input.slice(0, 120),
              verdict: entry.verdict,
              flags: entry.flags,
            },
            ...s.safetyFlags,
          ].slice(0, 50),
        })),

      challengeStats: { points: 0, streak: 0, completed: [], badges: [] },
      awardChallenge: (points, challengeId, badge) =>
        set((s) => {
          if (s.challengeStats.completed.includes(challengeId)) {
            return s
          }
          const today = new Date().toDateString()
          const yesterday = new Date(Date.now() - 86400000).toDateString()
          const lastWasYesterdayOrToday =
            s.challengeStats.lastPlayed === yesterday ||
            s.challengeStats.lastPlayed === today
          return {
            challengeStats: {
              points: s.challengeStats.points + points,
              streak: lastWasYesterdayOrToday
                ? s.challengeStats.lastPlayed === today
                  ? s.challengeStats.streak
                  : s.challengeStats.streak + 1
                : 1,
              completed: [...s.challengeStats.completed, challengeId],
              badges: badge && !s.challengeStats.badges.includes(badge)
                ? [...s.challengeStats.badges, badge]
                : s.challengeStats.badges,
              lastPlayed: today,
            },
          }
        }),
      resetChallenges: () =>
        set({ challengeStats: { points: 0, streak: 0, completed: [], badges: [] } }),

      recentWork: [],
      logRecent: (entry) =>
        set((s) => ({
          recentWork: [
            { id: `rw-${Date.now()}`, date: new Date().toISOString(), ...entry },
            ...s.recentWork,
          ].slice(0, 12),
        })),
    }),
    {
      name: 'chemverse-universe',
      partialize: (s) => ({
        savedItems: s.savedItems,
        stats: s.stats,
        safetyFlags: s.safetyFlags,
        challengeStats: s.challengeStats,
        recentWork: s.recentWork,
        mode: s.mode,
      }),
    }
  )
)
