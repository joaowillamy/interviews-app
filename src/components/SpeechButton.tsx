import { useSpeech } from '../useSpeech'

interface Props {
  text: string
  label?: string
}

export function SpeechButton({ text, label = 'Ouvir' }: Props) {
  const { speak, stop, speaking } = useSpeech()
  return (
    <button
      className="btn"
      onClick={() => speaking ? stop() : speak(text)}
      aria-pressed={speaking}
    >
      {speaking ? '⏹ Parar' : `🔊 ${label}`}
    </button>
  )
}
