'use client'

import * as React from 'react'

// Minimal type for the 3Dmol.js global
interface AtomSelectionSpec {
  [key: string]: unknown
}
interface AtomStyleSpec {
  [key: string]: unknown
}
interface Viewer {
  addModel(data: string, format: string): unknown
  setStyle(sel: AtomSelectionSpec, style: AtomStyleSpec): void
  setStyle(style: AtomStyleSpec): void
  addStyle(sel: AtomSelectionSpec, style: AtomStyleSpec): void
  addLabel(
    text: string,
    options: Record<string, unknown>,
    sel?: AtomSelectionSpec
  ): void
  removeAllLabels(): void
  zoomTo(sel?: AtomSelectionSpec): void
  zoom(mag: number): void
  spin(axis: string, speed?: number): void
  render(): void
  clear(): void
  rotate(angle: number, axis: string): void
  setViewStyle(style: { style: string }): void
  exportImage(callback: (url: string) => void): void
  png(): string
  pngURI(): string
}

interface ThreeDMolGlobal {
  createViewer(
    element: HTMLElement,
    config?: { backgroundColor?: string; antialias?: boolean; id?: string }
  ): Viewer
  createViewerGrid?(
    element: HTMLElement,
    config: Record<string, unknown>,
    viewers: Record<string, unknown>[]
  ): Viewer[]
  defaultstyles?: Record<string, unknown>
  builtinColorSchemes?: Record<string, unknown>
}

declare global {
  interface Window {
    $3Dmol?: ThreeDMolGlobal
  }
}

const SCRIPT_URL =
  'https://cdnjs.cloudflare.com/ajax/libs/3Dmol/2.4.2/3Dmol.min.js'

let loadPromise: Promise<ThreeDMolGlobal> | null = null

function load3Dmol(): Promise<ThreeDMolGlobal> {
  if (typeof window === 'undefined') {
    return Promise.reject(new Error('3Dmol requires browser'))
  }
  if (window.$3Dmol) return Promise.resolve(window.$3Dmol)
  if (loadPromise) return loadPromise

  loadPromise = new Promise<ThreeDMolGlobal>((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>(
      `script[src="${SCRIPT_URL}"]`
    )
    const onLoad = () => {
      if (window.$3Dmol) resolve(window.$3Dmol)
      else reject(new Error('3Dmol failed to initialize'))
    }
    if (existing) {
      existing.addEventListener('load', onLoad)
      existing.addEventListener('error', () =>
        reject(new Error('3Dmol script failed'))
      )
      return
    }
    const s = document.createElement('script')
    s.src = SCRIPT_URL
    s.async = true
    s.onload = onLoad
    s.onerror = () => reject(new Error('3Dmol script failed to load'))
    document.head.appendChild(s)
  })
  return loadPromise
}

export function use3Dmol() {
  const [ready, setReady] = React.useState(false)
  const [error, setError] = React.useState<string | null>(null)

  React.useEffect(() => {
    let active = true
    load3Dmol()
      .then(() => {
        if (active) setReady(true)
      })
      .catch((e) => {
        if (active) setError(e?.message ?? 'Failed to load 3Dmol.js')
      })
    return () => {
      active = false
    }
  }, [])

  return { ready, error, get3Dmol: () => window.$3Dmol ?? null }
}

export type { Viewer, ThreeDMolGlobal, AtomSelectionSpec, AtomStyleSpec }
