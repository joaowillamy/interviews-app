import { useState } from 'react'
import { useRecorder } from '../useRecorder'
import { AudioButton } from './AudioButton'
import { SpeechButton } from './SpeechButton'
import type { ThereIsItem } from '../data/thereIs'

interface Props {
  item: ThereIsItem
  n: number
}

export function ThereIsCard({ item, n }: Props) {
  const [showAnswer, setShowAnswer] = useState(false)
  const [recordings, setRecordings] = useState<{ q?: string; a?: string }>({})
  const [activeSlot, setActiveSlot] = useState<0 | 1 | null>(null)

  const { recording, error, start, stop } = useRecorder((key, url) => {
    setRecordings((r) => {
      const field = key === 0 ? 'q' : 'a'
      if (r[field]) URL.revokeObjectURL(r[field]!)
      return { ...r, [field]: url }
    })
    setActiveSlot(null)
  })

  const startSlot = async (slot: 0 | 1) => {
    setActiveSlot(slot)
    await start(slot)
  }
  const stopSlot = () => { stop(); setActiveSlot(null) }

  const isSpeakItem = item.type === 'speak'
  const isRewriteItem = item.type === 'rewrite'

  return (
    <div className="pt-card">
      {/* Type badge */}
      <div className="pt-verb-row">
        <span className="pt-n">{n}.</span>
        <span className="chip">
          {isSpeakItem ? '🗣 Falar' : '✏️ Reescrever'}
        </span>
        {isSpeakItem && item.hint && (
          <span className="chip" style={{ background: 'var(--hover)', color: 'var(--muted)' }}>
            💡 {item.hint}
          </span>
        )}
      </div>

      {/* Prompt / Question */}
      <div className="pt-line">
        <span className="pt-label">Q</span>
        <p className="pt-text">
          {isSpeakItem ? item.question : item.prompt}
        </p>
      </div>

      {/* Record your attempt */}
      <div className="row">
        <SpeechButton text={isSpeakItem ? item.question : item.prompt} label="Ouvir" />
        {recording && activeSlot === 0 ? (
          <button className="btn rec" onClick={stopSlot}>⏺ Parar</button>
        ) : (
          <button
            className="btn"
            disabled={!!(recording && activeSlot !== 0)}
            onClick={() => startSlot(0)}
          >
            🎙 {recordings.q ? 'Regravar tentativa' : 'Gravar tentativa'}
          </button>
        )}
        {recordings.q && <AudioButton src={recordings.q} label="Minha voz" />}
      </div>

      {/* Answer row */}
      <div className="pt-line" style={{ marginTop: 8 }}>
        <span className="pt-label">A</span>
        {showAnswer ? (
          <div style={{ flex: 1 }}>
            <p className="pt-text pt-answer">{item.answer}</p>
            {isRewriteItem && (
              <p className="note" style={{ marginTop: 4 }}>
                💬 {item.explanation}
              </p>
            )}
          </div>
        ) : (
          <button className="btn toggle" onClick={() => setShowAnswer(true)}>
            Mostrar resposta
          </button>
        )}
      </div>

      {/* Record the model answer */}
      {showAnswer && (
        <div className="row">
          <SpeechButton text={item.answer} label="Ouvir resposta" />
          {recording && activeSlot === 1 ? (
            <button className="btn rec" onClick={stopSlot}>⏺ Parar</button>
          ) : (
            <button
              className="btn"
              disabled={!!(recording && activeSlot !== 1)}
              onClick={() => startSlot(1)}
            >
              🎙 {recordings.a ? 'Regravar resposta' : 'Gravar resposta modelo'}
            </button>
          )}
          {recordings.a && <AudioButton src={recordings.a} label="Minha voz (resposta)" />}
        </div>
      )}

      {error && <p className="error">{error}</p>}
    </div>
  )
}
