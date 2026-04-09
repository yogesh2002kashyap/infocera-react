import useCounter from '../hooks/useCounter'
import { STATS } from '../utils/data'
import styles from './Stats.module.css'

function StatItem({ stat, delay }) {
  const { count, ref } = useCounter(stat.target)

  return (
    <div
      ref={ref}
      className={`${styles.item} reveal-card`}
      style={{ '--delay': delay }}
    >
      <span className={styles.num}>{count}</span>
      <span className={styles.suffix}>{stat.suffix}</span>
      <p>{stat.label}</p>
    </div>
  )
}

export default function Stats() {
  return (
    <section className={`section ${styles.stats}`} id="stats">
      <div className={styles.bg} />
      <div className="container">
        <div className={styles.grid}>
          {STATS.map((s, i) => (
            <StatItem key={s.label} stat={s} delay={`${i * 0.1}s`} />
          ))}
        </div>
      </div>
    </section>
  )
}
