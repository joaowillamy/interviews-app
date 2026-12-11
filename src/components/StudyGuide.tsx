import { story, tips } from '../data/questions'

export function StudyGuide() {
  return (
    <section className="card">
      <h2>Overall professional story</h2>
      <ol>{story.map(([t, d]) => <li key={t}><strong>{t}.</strong> {d}</li>)}</ol>
      <h2>Preparation tips</h2>
      <ul>{tips.map((t) => <li key={t}>{t}</li>)}</ul>
    </section>
  )
}
