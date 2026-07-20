import { useRef, useState, useCallback } from 'react'

// Generic history stack for canvas ImageData snapshots (undo/redo).
export function useHistory(maxSize = 20) {
  const past = useRef([])
  const future = useRef([])
  const [, forceRender] = useState(0)
  const bump = () => forceRender((n) => n + 1)

  const push = useCallback((snapshot) => {
    past.current.push(snapshot)
    if (past.current.length > maxSize) past.current.shift()
    future.current = []
    bump()
  }, [maxSize])

  const undo = useCallback((current) => {
    if (past.current.length === 0) return null
    const previous = past.current.pop()
    future.current.push(current)
    bump()
    return previous
  }, [])

  const redo = useCallback((current) => {
    if (future.current.length === 0) return null
    const next = future.current.pop()
    past.current.push(current)
    bump()
    return next
  }, [])

  const reset = useCallback(() => {
    past.current = []
    future.current = []
    bump()
  }, [])

  return {
    push,
    undo,
    redo,
    reset,
    canUndo: past.current.length > 0,
    canRedo: future.current.length > 0,
  }
}
