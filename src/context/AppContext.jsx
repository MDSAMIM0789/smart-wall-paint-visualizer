import { createContext, useContext, useState, useEffect } from 'react'

const AppContext = createContext(null)

export function AppProvider({ children }) {
  const [user, setUser] = useState(null)
  const [favorites, setFavorites] = useState([])
  const [projects, setProjects] = useState(() => window.__SMARTPAINT_PROJECTS__ || [])
  const [darkMode, setDarkMode] = useState(false)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode)
  }, [darkMode])

  const toggleFavorite = (colorId) => {
    setFavorites((prev) =>
      prev.includes(colorId) ? prev.filter((id) => id !== colorId) : [...prev, colorId]
    )
  }

  const saveProject = (project) => {
    setProjects((prev) => {
      const next = [{ ...project, id: Date.now(), date: new Date().toISOString() }, ...prev]
      window.__SMARTPAINT_PROJECTS__ = next
      return next
    })
  }

  const deleteProject = (id) => {
    setProjects((prev) => {
      const next = prev.filter((p) => p.id !== id)
      window.__SMARTPAINT_PROJECTS__ = next
      return next
    })
  }

  return (
    <AppContext.Provider
      value={{ user, setUser, favorites, toggleFavorite, projects, saveProject, deleteProject, darkMode, setDarkMode }}
    >
      {children}
    </AppContext.Provider>
  )
}

export const useApp = () => useContext(AppContext)
