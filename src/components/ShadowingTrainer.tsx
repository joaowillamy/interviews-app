import { useEffect, useRef, useState } from 'react'
import { audioUrl, sentenceFile } from '../audio'
import { useRecorder } from '../useRecorder'
import { AudioButton } from './AudioButton'

interface Props { id: string; sentences: string[]; progressKey: string }

/** Progresso salvo em localStorage como `progress:<stage>/<questionN>/step<N>` (N começa em 1). */
const storageKey = (k: string) => `intreview:progress:${k}`
function loadStep(k: string, max: number): number {
  const n = Number(localStorage.getItem(storageKey(k)))
  return Number.isInteger(n) && n >= 1 ? Math.min(n - 1, max) : 0
}

/** Treino de shadowing frase a frase. Reutilizável para qualquer pergunta. */
export function ShadowingTrainer({ id, sentences, progressKey }: Props) {
  const [index, setIndex] = useState(() => loadStep(progressKey, sentences.length))
  // Gravações por frase, mantidas enquanto o componente estiver montado.
  const [recordings, setRecordings] = useState<Record<number, string>>({})
  const urlsRef = useRef(recordings)
  urlsRef.current = recordings
  const { recording, error, start, stop } = useRecorder((key, newUrl) =>
    setRecordings((r) => {
      if (r[key]) URL.revokeObjectURL(r[key])
      return { ...r, [key]: newUrl }
    }),
  )
  const url = recordings[index]
  const done = index >= sentences.length

  // Para uma gravação em andamento ao trocar de frase.
  useEffect(() => stop, [index, stop])
  // Libera os blobs ao desmontar.
  useEffect(() => () => Object.values(urlsRef.current).forEach(URL.revokeObjectURL), [])
  useEffect(() => {
    localStorage.setItem(storageKey(progressKey), String(index + 1))
  }, [progressKey, index])

  if (done)
    return (
      <div className="done">
        🎉 Você terminou todas as frases!
        <button className="btn" onClick={() => setIndex(0)}>Recomeçar</button>
      </div>
    )

  return (
    <div className="trainer">
      <div className="progress">
        Frase {index + 1} de {sentences.length}
        <progress value={index} max={sentences.length} />
      </div>
      <p className="sentence">{sentences[index]}</p>
      <div className="row">
        <AudioButton key={`m${index}`} src={audioUrl(id, sentenceFile(index))} label="Ouvir modelo" />
        {recording ? (
          <button className="btn rec" onClick={stop}>⏺ Parar gravação</button>
        ) : (
          <button className="btn" onClick={() => start(index)}>🎙 {url ? 'Regravar' : 'Gravar'}</button>
        )}
        {url && <AudioButton key={url} src={url} label="Ouvir minha voz" />}
      </div>
      {error && <p className="error">{error}</p>}
      <div className="row">
        <button className="btn" disabled={index === 0} onClick={() => setIndex(index - 1)}>← Anterior</button>
        <button className="btn primary" onClick={() => setIndex(index + 1)}>
          Próxima →
        </button>
      </div>
    </div>
  )
}
