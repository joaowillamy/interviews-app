import { useState } from 'react'
import { SpeechButton } from './SpeechButton'
import type { QuizQuestion } from '../data/thereIsQuiz'

interface Props {
  question: QuizQuestion
  onAnswer: (correct: boolean) => void
}

export function QuizCard({ question, onAnswer }: Props) {
  const [selected, setSelected] = useState<number | null>(null)
  const [typed, setTyped] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const isCorrect = (): boolean => {
    if (question.type === 'mc') {
      return selected === question.correct
    }
    // fill: trim, lowercase, also accept partial match for multi-blank answers
    const userAnswer = typed.trim().toLowerCase()
    const expectedAnswer = (question.correct as string).trim().toLowerCase()
    // For multi-blank answers like "there were / there was", accept either part
    const parts = expectedAnswer.split('/')
    return parts.some((p) => userAnswer === p.trim() || userAnswer.includes(p.trim()))
  }

  const handleSubmit = () => {
    if (question.type === 'mc' && selected === null) return
    if (question.type === 'fill' && typed.trim() === '') return
    setSubmitted(true)
    onAnswer(isCorrect())
  }

  const correct = submitted && isCorrect()
  const wrong = submitted && !isCorrect()

  // Build the speech text for the prompt
  const promptText = question.blank
    ? `${question.prompt} ${question.blank}`
    : question.prompt

  return (
    <div className={`quiz-card${correct ? ' quiz-correct' : wrong ? ' quiz-wrong' : ''}`}>
      <div className="quiz-prompt-row">
        <p className="quiz-prompt">{question.prompt}</p>
        <SpeechButton text={promptText} label="Ouvir" />
      </div>

      {/* Fill-in-the-blank */}
      {question.type === 'fill' && question.blank && (
        <p className="quiz-blank">{question.blank}</p>
      )}

      {/* Multiple choice */}
      {question.type === 'mc' && question.options && (
        <div className="quiz-options">
          {question.options.map((opt, i) => (
            <label
              key={i}
              className={`quiz-option${
                submitted && i === question.correct ? ' quiz-option-correct' : ''
              }${
                submitted && selected === i && i !== question.correct ? ' quiz-option-wrong' : ''
              }${
                !submitted && selected === i ? ' quiz-option-selected' : ''
              }`}
            >
              <input
                type="radio"
                name={question.id}
                value={i}
                disabled={submitted}
                checked={selected === i}
                onChange={() => setSelected(i)}
              />
              {opt}
            </label>
          ))}
        </div>
      )}

      {/* Fill input */}
      {question.type === 'fill' && (
        <div className="quiz-fill-row">
          <input
            className="quiz-input"
            type="text"
            placeholder="Sua resposta..."
            value={typed}
            disabled={submitted}
            onChange={(e) => setTyped(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter') handleSubmit() }}
          />
        </div>
      )}

      {/* Submit or result */}
      {!submitted ? (
        <button
          className="btn primary"
          onClick={handleSubmit}
          disabled={question.type === 'mc' ? selected === null : typed.trim() === ''}
        >
          Verificar
        </button>
      ) : (
        <div className="quiz-feedback">
          <span className={correct ? 'quiz-badge-correct' : 'quiz-badge-wrong'}>
            {correct ? '✅ Correto!' : '❌ Errado'}
          </span>
          {wrong && question.type === 'fill' && (
            <p className="quiz-answer">Resposta esperada: <strong>{question.correct as string}</strong></p>
          )}
          {wrong && question.type === 'mc' && question.options && (
            <p className="quiz-answer">Resposta correta: <strong>{question.options[question.correct as number]}</strong></p>
          )}
          <p className="note quiz-explanation">💬 {question.explanation}</p>
          <SpeechButton
            text={question.type === 'fill'
              ? (question.correct as string)
              : (question.options?.[question.correct as number] ?? '')}
            label="Ouvir resposta"
          />
        </div>
      )}
    </div>
  )
}
