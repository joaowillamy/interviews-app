import { questions } from '../data/questions'
import { QuestionCard } from '../components/QuestionCard'
import { StudyGuide } from '../components/StudyGuide'

export default function HomePage() {
  const list = questions.filter((q) => q.stage === 'screening')
  return (
    <main>
      {list.map((q, i) => (
        <QuestionCard key={q.id} q={q} n={i + 1} />
      ))}
      <StudyGuide />
    </main>
  )
}
