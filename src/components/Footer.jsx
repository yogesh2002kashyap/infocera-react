import { FOOTER_LINKS } from '../utils/data'
import { smoothScrollTo } from '../utils/smoothScroll'
import styles from './Footer.module.css'

const SOCIALS = [
  { label: 'LinkedIn', abbr: 'in' },
  { label: 'Twitter',  abbr: '𝕏' },
  { label: 'GitHub',   abbr: 'gh' },
  { label: 'Instagram',abbr: 'ig' },
]

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.glow} />
      <div className="container">
        <div className={styles.top}>

          <div className={styles.brand}>
            <a
              className={styles.logo}
              href="#home"
              onClick={(e) => { e.preventDefault(); smoothScrollTo('#home') }}
            >
              <span className={styles.logoIcon}>⬡</span>
              <span className={styles.logoText}>Infocera</span>
            </a>
            <p>Future-driven technology solutions for ambitious businesses worldwide.</p>
            <div className={styles.socials}>
              {SOCIALS.map((s) => (
                <a key={s.label} href="#" aria-label={s.label} className={styles.socialLink}>
                  {s.abbr}
                </a>
              ))}
            </div>
          </div>

          <div className={styles.links}>
            {Object.entries(FOOTER_LINKS).map(([heading, items]) => (
              <div key={heading} className={styles.col}>
                <h5>{heading}</h5>
                {items.map((item) => (
                  <a key={item} href="#">{item}</a>
                ))}
              </div>
            ))}
          </div>

        </div>

        <div className={styles.bottom}>
          <p>© 2026 Infocera Technologies Pvt. Ltd. All rights reserved.</p>
          <p>Crafted with ❤️ in India</p>
        </div>
      </div>
    </footer>
  )
}
