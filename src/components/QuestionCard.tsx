import { useState } from 'react'
import { splitSentences, type Question } from '../data/questions'
import { audioUrl } from '../audio'
import { AudioButton } from './AudioButton'
import { FullAnswerRecorder } from './FullAnswerRecorder'
import { ShadowingTrainer } from './ShadowingTrainer'

export function QuestionCard({ q, n }: { q: Question; n: number }) {
  const [open, setOpen] = useState(false)
  const [longAnswer, setLongAnswer] = useState(false)
  const sentences = splitSentences(q.answer)

  const displayAnswer = longAnswer && q.answerLong ? q.answerLong : q.answer

  return (
    <section className="card">
      <div className="row head">
        <h2>{n}. {q.question}</h2>
        <AudioButton src={audioUrl(q.id, 'question')} label="Pergunta" />
      </div>
      <div className="chips">{q.keywords.map((k) => <span key={k} className="chip">{k}</span>)}</div>
      <button className="btn toggle" aria-expanded={open} onClick={() => setOpen(!open)}>
        {open ? '▾ Esconder treino' : '▸ Treinar resposta'}
      </button>
      {open && (
        <div className="body">
          {q.note && <p className="note">{q.note}</p>}
          <div className="row">
            <strong>Resposta completa</strong>
            <AudioButton src={audioUrl(q.id, 'full')} label="Ouvir tudo" />
            {q.answerLong && (
              <button
                className={`btn${longAnswer ? ' primary' : ''}`}
                onClick={() => setLongAnswer(!longAnswer)}
                title="Alternar entre resposta curta e elaborada"
              >
                {longAnswer ? '📝 Versão curta' : '📄 Versão elaborada'}
              </button>
            )}
          </div>
          {displayAnswer.split(/\n\s*\n/).map((p, i) => (
            <p key={i} className="full">{p.replace(/\n/g, ' ')}</p>
          ))}
          <FullAnswerRecorder />
          <hr />
          <ShadowingTrainer id={q.id} sentences={sentences} progressKey={`${q.stage}/question${n}`} />
        </div>
      )}
    </section>
  )
}
