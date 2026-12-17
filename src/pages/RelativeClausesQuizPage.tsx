import { QuizTrainer } from '../components/QuizTrainer'
import { relativeClausesQuiz } from '../data/relativeClausesQuiz'

export default function RelativeClausesQuizPage() {
  return (
    <main>
      <QuizTrainer questions={relativeClausesQuiz} title="Quiz: Who / That / Which" />
    </main>
  )
}
