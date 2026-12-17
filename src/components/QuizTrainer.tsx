import { useState } from 'react'
import { QuizCard } from './QuizCard'
import type { QuizQuestion } from '../data/thereIsQuiz'

interface Props {
  questions: QuizQuestion[]
  title: string
}

export function QuizTrainer({ questions, title }: Props) {
  const [index, setIndex] = useState(0)
  const [score, setScore] = useState(0)
  const [answered, setAnswered] = useState(false)
  const [finished, setFinished] = useState(false)

  const current = questions[index]
  const total = questions.length

  const handleAnswer = (correct: boolean) => {
    if (correct) setScore((s) => s + 1)
    setAnswered(true)
  }

  const next = () => {
    if (index + 1 >= total) {
      setFinished(true)
    } else {
      setIndex((i) => i + 1)
      setAnswered(false)
    }
  }

  const restart = () => {
    setIndex(0)
    setScore(0)
    setAnswered(false)
    setFinished(false)
  }

  if (finished) {
    const pct = Math.round((score / total) * 100)
    return (
      <div className="quiz-summary">
        <h2>{title}</h2>
        <div className="quiz-score-big">
          {score}/{total}
          <span className="quiz-pct">{pct}%</span>
        </div>
        <p className="quiz-score-msg">
          {pct === 100
            ? '🏆 Perfeito! Você dominou essa seção.'
            : pct >= 70
            ? '🎯 Bom trabalho! Revise os que errou.'
            : '📚 Continue praticando — você está evoluindo!'}
        </p>
        <button className="btn primary" onClick={restart}>🔄 Tentar de novo</button>
      </div>
    )
  }

  return (
    <div className="quiz-trainer">
      <div className="quiz-header">
        <h2>{title}</h2>
        <span className="quiz-counter">{index + 1} / {total}</span>
      </div>
      <div className="progress">
        <progress value={index} max={total} />
      </div>
      <div className="quiz-score-inline">✅ {score} correto{score !== 1 ? 's' : ''}</div>

      <QuizCard
        key={current.id}
        question={current}
        onAnswer={handleAnswer}
      />

      {answered && (
        <button className="btn primary quiz-next" onClick={next}>
          {index + 1 >= total ? 'Ver resultado →' : 'Próxima →'}
        </button>
      )}
    </div>
  )
}
