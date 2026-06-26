import React, { useEffect } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import Home from './pages/Home'
import ProjectsPage from './pages/ProjectsPage'
import BlogPage from './pages/BlogPage'
import NotFound from './pages/NotFound'
import AppContextProvider from './contexts/AppContext'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ParticleBackground from './components/ParticleBackground'
import './index.css'
import './App.css'

// ScrollToTop component ensures navigation resets the scroll position to the top and manages scroll snapping
function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
    if (pathname === '/') {
      document.documentElement.classList.add('snap-scroll')
    } else {
      document.documentElement.classList.remove('snap-scroll')
    }
  }, [pathname])

  return null
}

function App() {
  return (
    <AppContextProvider>
      <BrowserRouter>
        <ScrollToTop />
        <ParticleBackground />
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </AppContextProvider>
  )
}

export default App