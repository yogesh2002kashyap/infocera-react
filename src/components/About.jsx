import { smoothScrollTo } from '../utils/smoothScroll'
import SectionLabel from './SectionLabel'
import styles from './About.module.css'

const CHECKLIST = [
  'ISO 9001 certified delivery processes',
  'Agile-first, transparent communication',
  'Post-launch support & optimization',
  'NDA-backed intellectual property protection',
]

export default function About() {
  return (
    <section className="section about" id="about">
      <div className={`container ${styles.inner}`}>
        {/* Visual side */}
        <div className={`${styles.visual} reveal-left`}>
          <div className={styles.imgWrap}>
            <div className={styles.imgBg} />
            <div className={styles.imgCard}>
              <div className={styles.cardRow}>
                <div className={styles.dot} />
                <span>Systems Online</span>
              </div>
              <div className={styles.graph}>
                {[40, 70, 55, 90, 65, 80, 50].map((h, i) => (
                  <div key={i} className={styles.bar} style={{ height: `${h}%` }} />
                ))}
              </div>
              <p className={styles.cardLabel}>
                Performance: <strong>98.7%</strong>
              </p>
            </div>
            <div className={styles.badgeFloat}>
              <span>🏆</span>
              <div>
                <strong>Top Rated</strong>
                <small>Tech Agency 2025</small>
              </div>
            </div>
          </div>
        </div>

        {/* Text side */}
        <div className={`${styles.text} reveal-right`}>
          <SectionLabel>Our Story</SectionLabel>
          <h2 className={styles.title}>
            Technology With <em>Purpose</em>
          </h2>
          <p>
            At Infocera, we believe technology should solve real problems
            beautifully. Since 2015, we've partnered with startups and
            enterprises across 20+ countries to deliver digital transformations
            that matter.
          </p>
          <p>
            Our multidisciplinary team blends deep engineering expertise with
            creative design thinking — building systems that scale, perform, and
            delight at every touchpoint.
          </p>
          <ul className={styles.list}>
            {CHECKLIST.map((item) => (
              <li key={item}>
                <span className={styles.check}>✓</span>
                {item}
              </li>
            ))}
          </ul>
          <a
            href="#contact"
            className={styles.btn}
            onClick={(e) => { e.preventDefault(); smoothScrollTo('#contact') }}
          >
            Work With Us
            <svg viewBox="0 0 24 24">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  )
}
