import { useState, useEffect } from 'react'

const PHRASES = [
  'Intelligent AI',
  'Scalable Web Apps',
  'Data Pipelines',
  'IoT Networks',
  'Digital Futures',
]

export default function useTypingEffect() {
  const [displayed, setDisplayed] = useState('')
  const [phraseIdx, setPhraseIdx] = useState(0)
  const [charIdx, setCharIdx] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const current = PHRASES[phraseIdx]
    const next = isDeleting
      ? current.substring(0, charIdx - 1)
      : current.substring(0, charIdx + 1)

    let speed = isDeleting ? 60 : 100

    if (!isDeleting && next === current) {
      speed = 2200
    } else if (isDeleting && next === '') {
      speed = 400
    }

    const timer = setTimeout(() => {
      setDisplayed(next)
      if (!isDeleting && next === current) {
        setIsDeleting(true)
      } else if (isDeleting && next === '') {
        setIsDeleting(false)
        setPhraseIdx((i) => (i + 1) % PHRASES.length)
        setCharIdx(0)
        return
      } else {
        setCharIdx(isDeleting ? charIdx - 1 : charIdx + 1)
      }
    }, speed)

    return () => clearTimeout(timer)
  }, [charIdx, isDeleting, phraseIdx])

  return displayed
}
