import { useState } from 'react'
import { audioUrl } from '../audio'
import { useRecorder } from '../useRecorder'
import { AudioButton } from './AudioButton'
import type { PastTenseItem } from '../data/pastTense'

interface Props {
  item: PastTenseItem
  n: number
}

export function PastTenseCard({ item, n }: Props) {
  const [showAnswer, setShowAnswer] = useState(false)
  const [longAnswer, setLongAnswer] = useState(false)
  const [recordings, setRecordings] = useState<{ q?: string; a?: string }>({})
  // Which slot is actively recording: 0 = question, 1 = answer, null = none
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

  const stopSlot = () => {
    stop()
    setActiveSlot(null)
  }

  const answerText = longAnswer && item.answerLong ? item.answerLong : item.answer
  const answerAudioFile = longAnswer && item.answerLong ? 'answer-long' : 'answer'

  return (
    <div className="pt-card">
      {/* verb badge */}
      <div className="pt-verb-row">
        <span className="pt-n">{n}.</span>
        <span className="pt-verb">{item.verb}</span>
        <span className="chip">{item.sound}</span>
        <AudioButton src={audioUrl(item.id, 'verb')} label="Ouvir verbo" />
      </div>

      {/* Question row */}
      <div className="pt-line">
        <span className="pt-label">Q</span>
        <p className="pt-text">{item.question}</p>
      </div>
      <div className="row">
        <AudioButton src={audioUrl(item.id, 'question')} label="Ouvir pergunta" />
        {recording && activeSlot === 0 ? (
          <button className="btn rec" onClick={stopSlot}>⏺ Parar</button>
        ) : (
          <button
            className="btn"
            disabled={recording && activeSlot !== 0}
            onClick={() => startSlot(0)}
          >
            🎙 {recordings.q ? 'Regravar Q' : 'Gravar resposta'}
          </button>
        )}
        {recordings.q && <AudioButton src={recordings.q} label="Minha voz (Q)" />}
      </div>

      {/* Answer row */}
      <div className="pt-line">
        <span className="pt-label">A</span>
        {showAnswer ? (
          <p className="pt-text pt-answer">{answerText}</p>
        ) : (
          <button className="btn toggle" onClick={() => setShowAnswer(true)}>
            Mostrar resposta
          </button>
        )}
      </div>

      {showAnswer && (
        <>
          {/* Short / Long toggle */}
          {item.answerLong && (
            <div className="row" style={{ marginBottom: 4 }}>
              <button
                className={`btn${!longAnswer ? ' primary' : ''}`}
                onClick={() => setLongAnswer(false)}
              >
                📝 Curta
              </button>
              <button
                className={`btn${longAnswer ? ' primary' : ''}`}
                onClick={() => setLongAnswer(true)}
              >
                📄 Elaborada
              </button>
            </div>
          )}

          <div className="row">
            <AudioButton src={audioUrl(item.id, answerAudioFile)} label="Ouvir resposta" />
            {recording && activeSlot === 1 ? (
              <button className="btn rec" onClick={stopSlot}>⏺ Parar</button>
            ) : (
              <button
                className="btn"
                disabled={recording && activeSlot !== 1}
                onClick={() => startSlot(1)}
              >
                🎙 {recordings.a ? 'Regravar A' : 'Gravar resposta'}
              </button>
            )}
            {recordings.a && <AudioButton src={recordings.a} label="Minha voz (A)" />}
          </div>
        </>
      )}

      {error && <p className="error">{error}</p>}
    </div>
  )
}
