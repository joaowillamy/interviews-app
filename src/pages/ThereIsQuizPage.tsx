import { QuizTrainer } from '../components/QuizTrainer'
import { thereIsQuiz } from '../data/thereIsQuiz'

export default function ThereIsQuizPage() {
  return (
    <main>
      <QuizTrainer questions={thereIsQuiz} title="Quiz: There is / There are" />
    </main>
  )
}
