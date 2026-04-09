import { useEffect, useRef } from 'react'
import styles from './ParticleCanvas.module.css'

export default function ParticleCanvas() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let W, H, particles = [], rafId

    function resize() {
      W = canvas.width  = window.innerWidth
      H = canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    class Particle {
      constructor() { this.reset(true) }
      reset(init = false) {
        this.x     = Math.random() * W
        this.y     = init ? Math.random() * H : H + 5
        this.r     = Math.random() * 1.2 + 0.3
        this.vx    = (Math.random() - 0.5) * 0.3
        this.vy    = -(Math.random() * 0.4 + 0.1)
        this.alpha = Math.random() * 0.5 + 0.1
        this.color = Math.random() > 0.5 ? '108,99,255' : '0,212,255'
      }
      update() {
        this.x += this.vx
        this.y += this.vy
        if (this.y < -5) this.reset()
      }
      draw() {
        ctx.beginPath()
        ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${this.color},${this.alpha})`
        ctx.fill()
      }
    }

    for (let i = 0; i < 120; i++) particles.push(new Particle())

    function drawConnections() {
      const maxDist = 120
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x
          const dy = particles[i].y - particles[j].y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * 0.08
            ctx.beginPath()
            ctx.moveTo(particles[i].x, particles[i].y)
            ctx.lineTo(particles[j].x, particles[j].y)
            ctx.strokeStyle = `rgba(108,99,255,${alpha})`
            ctx.lineWidth = 0.5
            ctx.stroke()
          }
        }
      }
    }

    function render() {
      ctx.clearRect(0, 0, W, H)
      drawConnections()
      particles.forEach((p) => { p.update(); p.draw() })
      rafId = requestAnimationFrame(render)
    }
    render()

    return () => {
      window.removeEventListener('resize', resize)
      cancelAnimationFrame(rafId)
    }
  }, [])

  return <canvas ref={canvasRef} className={styles.canvas} />
}
