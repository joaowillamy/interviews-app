// Gera os áudios em public/audio/<id>/.
// Regenera apenas os arquivos cujo texto foi alterado (detectado por hash SHA-1).
// Uso: npm run audio [-- --force]
import { MsEdgeTTS, OUTPUT_FORMAT } from 'msedge-tts'
import { mkdir, writeFile, readFile, access } from 'node:fs/promises'
import { createHash } from 'node:crypto'
import { join } from 'node:path'
import { questions, splitSentences } from '../src/data/questions'
import { pastTenseItems } from '../src/data/pastTense'

const VOICE = 'en-US-ChristopherNeural'
const force = process.argv.includes('--force')

const tts = new MsEdgeTTS()
await tts.setMetadata(VOICE, OUTPUT_FORMAT.AUDIO_24KHZ_96KBITRATE_MONO_MP3)

function textHash(text: string): string {
  return createHash('sha1').update(text).digest('hex').slice(0, 12)
}

/** Lê o hash gravado ao lado do mp3 (.hash), se existir. */
async function readStoredHash(file: string): Promise<string | null> {
  const hashFile = file + '.hash'
  try {
    return (await readFile(hashFile, 'utf8')).trim()
  } catch {
    return null
  }
}

async function synth(text: string, file: string) {
  const hash = textHash(text)

  if (!force) {
    const fileExists = await access(file).then(() => true, () => false)
    if (fileExists) {
      const storedHash = await readStoredHash(file)
      if (storedHash === hash) {
        console.log('skip', file)
        return
      }
    }
  }

  const { audioStream } = tts.toStream(text)
  const chunks: Buffer[] = []
  for await (const c of audioStream) chunks.push(c as Buffer)
  await writeFile(file, Buffer.concat(chunks))
  await writeFile(file + '.hash', hash, 'utf8')
  console.log('ok  ', file)
}

// ── Screening questions ──────────────────────────────────────────────────────
for (const q of questions) {
  const dir = join('public', 'audio', q.id)
  await mkdir(dir, { recursive: true })
  await synth(q.question, join(dir, 'question.mp3'))
  await synth(splitSentences(q.answer).join(' '), join(dir, 'full.mp3'))
  for (const [i, s] of splitSentences(q.answer).entries())
    await synth(s, join(dir, `s${String(i + 1).padStart(2, '0')}.mp3`))
}

// ── Past-tense Q&A pairs ─────────────────────────────────────────────────────
for (const item of pastTenseItems) {
  const dir = join('public', 'audio', item.id)
  await mkdir(dir, { recursive: true })
  await synth(item.verb, join(dir, 'verb.mp3'))
  await synth(item.question, join(dir, 'question.mp3'))
  await synth(item.answer, join(dir, 'answer.mp3'))
}
