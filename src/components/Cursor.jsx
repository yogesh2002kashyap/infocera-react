import { useEffect, useRef } from 'react'
import styles from './Cursor.module.css'

export default function Cursor() {
  const cursorRef = useRef(null)
  const trailRef  = useRef(null)
  const mouse = useRef({ x: 0, y: 0 })
  const trail = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const onMove = (e) => {
      mouse.current = { x: e.clientX, y: e.clientY }
      if (cursorRef.current) {
        cursorRef.current.style.left = e.clientX + 'px'
        cursorRef.current.style.top  = e.clientY + 'px'
      }
    }
    document.addEventListener('mousemove', onMove)

    let rafId
    function animateTrail() {
      trail.current.x += (mouse.current.x - trail.current.x) * 0.12
      trail.current.y += (mouse.current.y - trail.current.y) * 0.12
      if (trailRef.current) {
        trailRef.current.style.left = trail.current.x + 'px'
        trailRef.current.style.top  = trail.current.y + 'px'
      }
      rafId = requestAnimationFrame(animateTrail)
    }
    animateTrail()

    // Scale on interactive elements
    const onEnter = () => {
      if (cursorRef.current) {
        cursorRef.current.style.transform = 'translate(-50%,-50%) scale(2)'
        cursorRef.current.style.opacity = '0.7'
      }
    }
    const onLeave = () => {
      if (cursorRef.current) {
        cursorRef.current.style.transform = 'translate(-50%,-50%) scale(1)'
        cursorRef.current.style.opacity = '1'
      }
    }
    const addListeners = () => {
      document.querySelectorAll('a, button, .pcard, .scard').forEach((el) => {
        el.addEventListener('mouseenter', onEnter)
        el.addEventListener('mouseleave', onLeave)
      })
    }
    // slight delay to let DOM mount
    const t = setTimeout(addListeners, 500)

    return () => {
      document.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(rafId)
      clearTimeout(t)
    }
  }, [])

  return (
    <>
      <div ref={cursorRef} className={styles.cursor} />
      <div ref={trailRef}  className={styles.cursorTrail} />
    </>
  )
}
