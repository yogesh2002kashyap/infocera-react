import useTypingEffect from '../hooks/useTypingEffect'
import { smoothScrollTo } from '../utils/smoothScroll'
import styles from './Hero.module.css'

export default function Hero() {
  const typed = useTypingEffect()

  const handleScroll = (e, href) => {
    e.preventDefault()
    smoothScrollTo(href)
  }

  return (
    <section className={styles.hero} id="home">
      <div className={styles.heroGrid} />

      <div className={styles.heroContent}>
        <div className={`${styles.heroBadge} reveal`}>
          <span className={styles.badgeDot} />
          Pioneering Digital Excellence Since 2015
        </div>

        <h1 className={`${styles.heroHeading} reveal`}>
          We Build
          <br />
          <span className={styles.typeWrap}>
            <span className={styles.typedText}>{typed}</span>
            <span className={styles.typeCursor}>|</span>
          </span>
        </h1>

        <p className={`${styles.heroSub} reveal`}>
          Transforming businesses through cutting-edge AI, immersive web
          experiences, and intelligent data solutions that redefine what's
          possible.
        </p>

        <div className={`${styles.heroActions} reveal`}>
          <a
            href="#contact"
            className={styles.btnPrimary}
            onClick={(e) => handleScroll(e, '#contact')}
          >
            <span>Start a Project</span>
            <svg viewBox="0 0 24 24">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>
          <a
            href="#portfolio"
            className={styles.btnGhost}
            onClick={(e) => handleScroll(e, '#portfolio')}
          >
            <span>View Our Work</span>
          </a>
        </div>

        <div className={`${styles.heroStats} reveal`}>
          <div className={styles.hStat}>
            <strong>200+</strong>
            <span>Projects</span>
          </div>
          <div className={styles.hStatDivider} />
          <div className={styles.hStat}>
            <strong>50+</strong>
            <span>Experts</span>
          </div>
          <div className={styles.hStatDivider} />
          <div className={styles.hStat}>
            <strong>98%</strong>
            <span>Satisfaction</span>
          </div>
        </div>
      </div>

      <div className={styles.heroVisual}>
        <div className={`${styles.orbRing} ${styles.ring1}`} />
        <div className={`${styles.orbRing} ${styles.ring2}`} />
        <div className={`${styles.orbRing} ${styles.ring3}`} />
        <div className={styles.orbCore}>
          <div className={styles.orbInner}>
            <svg className={styles.orbIcon} viewBox="0 0 80 80" fill="none">
              <circle cx="40" cy="40" r="35" stroke="url(#g1)" strokeWidth="1.5" />
              <path
                d="M20 40h40M40 20v40M28 28l24 24M52 28L28 52"
                stroke="url(#g2)"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
              <defs>
                <linearGradient id="g1" x1="5" y1="5" x2="75" y2="75">
                  <stop stopColor="#6c63ff" />
                  <stop offset="1" stopColor="#00d4ff" />
                </linearGradient>
                <linearGradient id="g2" x1="20" y1="20" x2="60" y2="60">
                  <stop stopColor="#a78bfa" />
                  <stop offset="1" stopColor="#38bdf8" />
                </linearGradient>
              </defs>
            </svg>
          </div>
        </div>
        <div className={`${styles.chip} ${styles.chip1}`}>🤖 AI</div>
        <div className={`${styles.chip} ${styles.chip2}`}>📊 Analytics</div>
        <div className={`${styles.chip} ${styles.chip3}`}>🌐 Web</div>
        <div className={`${styles.chip} ${styles.chip4}`}>📡 IoT</div>
      </div>
    </section>
  )
}
