import { useEffect, useRef } from 'react'
import { SERVICES } from '../utils/data'
import SectionLabel from './SectionLabel'
import styles from './Services.module.css'

function ServiceCard({ service, delay }) {
  const cardRef = useRef(null)

  useEffect(() => {
    const card = cardRef.current
    if (!card) return

    const onMove = (e) => {
      const rect = card.getBoundingClientRect()
      const x = e.clientX - rect.left - rect.width / 2
      const y = e.clientY - rect.top  - rect.height / 2
      const maxTilt = 6
      const tiltX =  (y / (rect.height / 2)) * maxTilt
      const tiltY = -(x / (rect.width  / 2)) * maxTilt
      card.style.transform = `perspective(600px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) translateY(-6px)`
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
      className={`${styles.card} ${service.featured ? styles.featured : ''} reveal-card scard`}
      style={{ '--delay': delay }}
    >
      {service.featured && (
        <div className={styles.badge}>Most Popular</div>
      )}
      <div
        className={styles.icon}
        dangerouslySetInnerHTML={{ __html: service.icon }}
      />
      <h3>{service.title}</h3>
      <p>{service.desc}</p>
      <a href="#contact" className={styles.link}>
        Explore <span>→</span>
      </a>
      <div className={styles.glow} />
    </div>
  )
}

export default function Services() {
  return (
    <section className="section services" id="services">
      <div className="container">
        <SectionLabel>What We Do</SectionLabel>
        <h2 className={`${styles.title} reveal`}>
          Services That <em>Elevate</em>
        </h2>
        <p className={`${styles.sub} reveal`}>
          End-to-end digital solutions crafted for tomorrow's challenges,
          delivered today.
        </p>
        <div className={styles.grid}>
          {SERVICES.map((s, i) => (
            <ServiceCard
              key={s.title}
              service={s}
              delay={`${i * 0.1}s`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
