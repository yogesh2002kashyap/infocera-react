import { useEffect, useRef } from 'react'
import { FEATURES } from '../utils/data'
import SectionLabel from './SectionLabel'
import styles from './Features.module.css'

function FeatureCard({ feat, delay }) {
  const cardRef = useRef(null)

  useEffect(() => {
    const card = cardRef.current
    if (!card) return
    const onMove = (e) => {
      const rect = card.getBoundingClientRect()
      const x = e.clientX - rect.left - rect.width / 2
      const y = e.clientY - rect.top  - rect.height / 2
      card.style.transform = `perspective(600px) rotateX(${(y / (rect.height / 2)) * 6}deg) rotateY(${-(x / (rect.width / 2)) * 6}deg) translateY(-4px)`
    }
    const onLeave = () => { card.style.transform = '' }
    card.addEventListener('mousemove', onMove)
    card.addEventListener('mouseleave', onLeave)
    return () => {
      card.removeEventListener('mousemove', onMove)
      card.removeEventListener('mouseleave', onLeave)
    }
  }, [])

  return (
    <div
      ref={cardRef}
      className={`${styles.card} reveal-card fcard`}
      style={{ '--delay': delay }}
    >
      <div className={styles.num}>{feat.num}</div>
      <span className={styles.icon}>{feat.icon}</span>
      <h4>{feat.title}</h4>
      <p>{feat.desc}</p>
    </div>
  )
}

export default function Features() {
  return (
    <section className={`section ${styles.features}`} id="features">
      <div className="container">
        <SectionLabel>Why Infocera</SectionLabel>
        <h2 className={`${styles.title} reveal`}>
          Built for the <em>Future</em>
        </h2>
        <div className={styles.grid}>
          {FEATURES.map((f, i) => (
            <FeatureCard key={f.title} feat={f} delay={`${i * 0.1}s`} />
          ))}
        </div>
      </div>
    </section>
  )
}
