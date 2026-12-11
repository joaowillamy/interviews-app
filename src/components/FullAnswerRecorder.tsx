import { useEffect, useRef, useState } from 'react'
import { useRecorder } from '../useRecorder'
import { AudioButton } from './AudioButton'

/** Grava, reproduz e regrava a resposta completa de uma pergunta (mantida enquanto montado). */
export function FullAnswerRecorder() {
  const [url, setUrl] = useState<string | null>(null)
  const urlRef = useRef(url)
  urlRef.current = url
  const { recording, error, start, stop } = useRecorder((_, newUrl) =>
    setUrl((old) => {
      if (old) URL.revokeObjectURL(old)
      return newUrl
    }),
  )

  useEffect(() => () => { if (urlRef.current) URL.revokeObjectURL(urlRef.current) }, [])

  return (
    <div className="full-recorder">
      <div className="row">
        {recording ? (
          <button className="btn rec" onClick={stop}>⏺ Parar gravação</button>
        ) : (
          <button className="btn" onClick={() => start(0)}>🎙 {url ? 'Regravar resposta completa' : 'Gravar resposta completa'}</button>
        )}
        {url && <AudioButton key={url} src={url} label="Ouvir minha resposta" />}
      </div>
      {error && <p className="error">{error}</p>}
    </div>
  )
}
