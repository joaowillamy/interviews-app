import { useCallback, useEffect, useRef, useState } from 'react'

/** Grava áudio e entrega o resultado via `onSave(key, url)`; quem chama decide onde guardar. */
export function useRecorder(onSave: (key: number, url: string) => void) {
  const [recording, setRecording] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const rec = useRef<MediaRecorder | null>(null)
  const save = useRef(onSave)
  save.current = onSave

  const start = useCallback(async (key: number) => {
    try {
      setError(null)
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      const mr = new MediaRecorder(stream)
      const parts: Blob[] = []
      mr.ondataavailable = (e) => parts.push(e.data)
      mr.onstop = () => {
        stream.getTracks().forEach((t) => t.stop())
        save.current(key, URL.createObjectURL(new Blob(parts, { type: mr.mimeType })))
      }
      mr.start()
      rec.current = mr
      setRecording(true)
    } catch {
      setError('Não consegui acessar o microfone. Verifique a permissão do navegador.')
    }
  }, [])

  const stop = useCallback(() => {
    if (rec.current?.state === 'recording') rec.current.stop()
    setRecording(false)
  }, [])

  useEffect(() => () => { if (rec.current?.state === 'recording') rec.current.stop() }, [])

  return { recording, error, start, stop }
}
