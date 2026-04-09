import { useState, useEffect, useRef, useCallback } from 'react'
import { TESTIMONIALS } from '../utils/data'
import SectionLabel from './SectionLabel'
import styles from './Testimonials.module.css'

export default function Testimonials() {
  const [current, setCurrent] = useState(0)
  const autoRef  = useRef(null)
  const sliderRef = useRef(null)
  const dragStartX = useRef(0)

  const goTo = useCallback((idx) => {
    setCurrent((idx + TESTIMONIALS.length) % TESTIMONIALS.length)
  }, [])

  const resetAuto = useCallback(() => {
    clearInterval(autoRef.current)
    autoRef.current = setInterval(() => goTo(current + 1), 5000)
  }, [current, goTo])

  useEffect(() => {
    autoRef.current = setInterval(() => setCurrent((c) => (c + 1) % TESTIMONIALS.length), 5000)
    return () => clearInterval(autoRef.current)
  }, [])

  // Touch / pointer drag support
  useEffect(() => {
    const el = sliderRef.current
    if (!el) return
    const onDown = (e) => { dragStartX.current = e.clientX }
    const onUp   = (e) => {
      const diff = dragStartX.current - e.clientX
      if (Math.abs(diff) > 50) {
        diff > 0 ? goTo(current + 1) : goTo(current - 1)
        resetAuto()
      }
    }
    el.addEventListener('pointerdown', onDown)
    el.addEventListener('pointerup',   onUp)
    return () => {
      el.removeEventListener('pointerdown', onDown)
      el.removeEventListener('pointerup',   onUp)
    }
  }, [current, goTo, resetAuto])

  const handlePrev = () => { goTo(current - 1); clearInterval(autoRef.current); autoRef.current = setInterval(() => setCurrent((c) => (c + 1) % TESTIMONIALS.length), 5000) }
  const handleNext = () => { goTo(current + 1); clearInterval(autoRef.current); autoRef.current = setInterval(() => setCurrent((c) => (c + 1) % TESTIMONIALS.length), 5000) }

  return (
    <section className={`section ${styles.testimonials}`} id="testimonials">
      <div className="container">
        <SectionLabel>Client Voice</SectionLabel>
        <h2 className={`${styles.title} reveal`}>
          Trusted by <em>Leaders</em>
        </h2>

        <div className={styles.sliderWrap}>
          <div
            ref={sliderRef}
            className={styles.slider}
            style={{ transform: `translateX(-${current * 100}%)` }}
          >
            {TESTIMONIALS.map((t) => (
              <div key={t.name} className={styles.card}>
                <div className={styles.stars}>★★★★★</div>
                <p>"{t.quote}"</p>
                <div className={styles.author}>
                  <div className={styles.avatar}>{t.initials}</div>
                  <div>
                    <strong>{t.name}</strong>
                    <span>{t.role}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className={styles.controls}>
            <button className={styles.btn} onClick={handlePrev} aria-label="Previous">‹</button>
            <div className={styles.dots}>
              {TESTIMONIALS.map((_, i) => (
                <button
                  key={i}
                  className={`${styles.dot} ${i === current ? styles.dotActive : ''}`}
                  onClick={() => { goTo(i); clearInterval(autoRef.current); autoRef.current = setInterval(() => setCurrent((c) => (c + 1) % TESTIMONIALS.length), 5000) }}
                  aria-label={`Slide ${i + 1}`}
                />
              ))}
            </div>
            <button className={styles.btn} onClick={handleNext} aria-label="Next">›</button>
          </div>
        </div>
      </div>
    </section>
  )
}
