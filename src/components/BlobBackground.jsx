import { useEffect } from 'react'
import styles from './BlobBackground.module.css'

export default function BlobBackground() {
  useEffect(() => {
    const blobs = document.querySelectorAll(`.${styles.blob}`)
    const onScroll = () => {
      const sy = window.scrollY
      blobs.forEach((b, i) => {
        const speed = (i + 1) * 0.04
        b.style.transform = `translate(0, ${sy * speed}px)`
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div className={styles.blobsWrap} aria-hidden="true">
      <div className={`${styles.blob} ${styles.blob1}`} />
      <div className={`${styles.blob} ${styles.blob2}`} />
      <div className={`${styles.blob} ${styles.blob3}`} />
    </div>
  )
}
