import { useEffect } from 'react'
import { useSmoothScroll } from './hooks/useSmoothScroll'
import { pointer } from './lib/store'
import Scene3D from './components/Scene3D'
import CursorGlow from './components/CursorGlow'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import About from './components/About'
import Work from './components/Work'
import Stack from './components/Stack'
import Reel from './components/Reel'
import Contact from './components/Contact'

export default function App() {
  useSmoothScroll()

  // Track the mouse once for the 3D camera and the cursor glow
  useEffect(() => {
    const onMove = (e) => {
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1
      pointer.y = (e.clientY / window.innerHeight) * 2 - 1
      pointer.cx = e.clientX
      pointer.cy = e.clientY
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [])

  return (
    <>
      <Scene3D />
      <CursorGlow />
      <Nav />
      <main className="relative z-[2]">
        <Hero />
        <Marquee />
        <About />
        <Work />
        <Stack />
        <Reel />
        <Contact />
      </main>
    </>
  )
}
