import { useEffect, useRef } from 'react'
import { PORTFOLIO } from '../utils/data'
import SectionLabel from './SectionLabel'
import styles from './Portfolio.module.css'

function PortfolioCard({ item, delay }) {
  const cardRef = useRef(null)

  useEffect(() => {
    const card = cardRef.current
    if (!card) return
    const onMove = (e) => {
      const rect = card.getBoundingClientRect()
      const x = e.clientX - rect.left - rect.width / 2
      const y = e.clientY - rect.top  - rect.height / 2
      card.style.transform = `perspective(800px) rotateY(${x / 30}deg) rotateX(${-y / 30}deg) scale(1.02)`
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
      className={`${styles.card} reveal-card pcard`}
      style={{ '--delay': delay }}
    >
      <div className={styles.img} style={{ background: item.bg }}>
        <div className={`${styles.pattern} ${styles[item.patternClass]}`} />
        <div className={styles.overlay}>
          <span className={styles.tag}>{item.tag}</span>
          <h3>{item.title}</h3>
          <p>{item.desc}</p>
          <a href="#contact" className={styles.caseBtn}>View Case Study →</a>
        </div>
      </div>
    </div>
  )
}

export default function Portfolio() {
  return (
    <section className="section" id="portfolio">
      <div className="container">
        <SectionLabel>Our Work</SectionLabel>
        <h2 className={`${styles.title} reveal`}>
          Recent <em>Projects</em>
        </h2>
        <div className={styles.grid}>
          {PORTFOLIO.map((item, i) => (
            <PortfolioCard key={item.title} item={item} delay={`${i * 0.1}s`} />
          ))}
        </div>
      </div>
    </section>
  )
}
