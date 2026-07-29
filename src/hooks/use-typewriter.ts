import { useEffect, useState } from 'react'

type Options = {
  typeSpeed?: number
  deleteSpeed?: number
  holdTime?: number
  gapTime?: number
}

/** Cycles through `words`, typing and deleting one character at a time. */
export function useTypewriter(
  words: readonly string[],
  { typeSpeed = 90, deleteSpeed = 45, holdTime = 1600, gapTime = 300 }: Options = {},
) {
  const [text, setText] = useState('')
  const [wordIndex, setWordIndex] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    if (words.length === 0) return

    const word = words[wordIndex % words.length]
    let delay: number

    if (!deleting && text === word) {
      delay = holdTime
    } else if (deleting && text === '') {
      delay = gapTime
    } else {
      delay = deleting ? deleteSpeed : typeSpeed
    }

    const timer = window.setTimeout(() => {
      if (!deleting && text === word) {
        setDeleting(true)
      } else if (deleting && text === '') {
        setDeleting(false)
        setWordIndex((i) => (i + 1) % words.length)
      } else {
        setText(
          deleting ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1),
        )
      }
    }, delay)

    return () => window.clearTimeout(timer)
  }, [text, deleting, wordIndex, words, typeSpeed, deleteSpeed, holdTime, gapTime])

  return text
}
