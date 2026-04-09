import styles from './Marquee.module.css'

const ITEMS = [
  'Web Development', 'AI Solutions', 'Data Analytics', 'IoT Systems',
  'IT Consulting', 'Cloud Services', 'Machine Learning', 'Cyber Security',
]

export default function Marquee() {
  const segments = [...ITEMS, ...ITEMS]

  return (
    <div className={styles.band}>
      <div className={styles.track}>
        {segments.map((item, i) => (
          <span key={i}>
            <span className={styles.item}>{item}</span>
            <span className={styles.dot}>✦</span>
          </span>
        ))}
      </div>
    </div>
  )
}
