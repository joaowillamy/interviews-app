import { useEffect, useRef, useState } from 'react'

interface Props { src: string; label?: string }

export function AudioButton({ src, label = 'Ouvir' }: Props) {
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const [playing, setPlaying] = useState(false)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    setPlaying(false)
    setReady(false)

    const a = new Audio()
    audioRef.current = a

    const onCanPlay = () => setReady(true)
    const onEnded = () => setPlaying(false)
    const onPause = () => setPlaying(false)
    const onPlay = () => setPlaying(true)

    a.addEventListener('canplay', onCanPlay)
    a.addEventListener('ended', onEnded)
    a.addEventListener('pause', onPause)
    a.addEventListener('play', onPlay)

    a.src = src
    a.load()

    return () => {
      a.removeEventListener('canplay', onCanPlay)
      a.removeEventListener('ended', onEnded)
      a.removeEventListener('pause', onPause)
      a.removeEventListener('play', onPlay)
      a.pause()
      a.src = ''
    }
  }, [src])

  const toggle = () => {
    const a = audioRef.current
    if (!a || !ready) return
    if (playing) {
      a.pause()
      a.currentTime = 0
    } else {
      void a.play()
    }
  }

  return (
    <button className="btn" onClick={toggle} aria-pressed={playing} disabled={!ready}>
      {playing ? '⏹ Parar' : `▶ ${label}`}
    </button>
  )
}
