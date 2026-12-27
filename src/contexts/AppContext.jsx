import React, { createContext, useContext, useState, useEffect } from 'react'

const AppContext = createContext()

export const useApp = () => {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within an AppContextProvider')
  }
  return context
}

export default function AppContextProvider({ children }) {
  const [currentProject, setCurrentProject] = useState(0)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [activeTech, setActiveTech] = useState(null)
  
  const [theme, setTheme] = useState(() => {
    const themeDefaultVersion = 'light-default-v1'
    if (localStorage.getItem('theme-default-version') !== themeDefaultVersion) {
      localStorage.setItem('theme', 'light')
      localStorage.setItem('theme-default-version', themeDefaultVersion)
    }
    return localStorage.getItem('theme') || 'light'
  })

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('theme', theme)
  }, [theme])

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))
  }

  const value = {
    currentProject,
    setCurrentProject,
    isMenuOpen,
    setIsMenuOpen,
    activeTech,
    setActiveTech,
    theme,
    toggleTheme
  }

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  )
}
