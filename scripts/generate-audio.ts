// Gera os áudios (pergunta, resposta completa, frase a frase) em public/audio/<id>/.
// Uso: npm run audio [-- --force]
import { MsEdgeTTS, OUTPUT_FORMAT } from 'msedge-tts'
import { mkdir, writeFile, access } from 'node:fs/promises'
import { join } from 'node:path'
import { questions, splitSentences } from '../src/data/questions'
import { pastTenseItems } from '../src/data/pastTense'

const VOICE = 'en-US-ChristopherNeural' // voz masculina de narrador
const force = process.argv.includes('--force')
const exists = (p: string) => access(p).then(() => true, () => false)

const tts = new MsEdgeTTS()
await tts.setMetadata(VOICE, OUTPUT_FORMAT.AUDIO_24KHZ_96KBITRATE_MONO_MP3)

async function synth(text: string, file: string) {
  if (!force && (await exists(file))) return console.log('skip', file)
  const { audioStream } = tts.toStream(text)
  const chunks: Buffer[] = []
  for await (const c of audioStream) chunks.push(c as Buffer)
  await writeFile(file, Buffer.concat(chunks))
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
  if (item.answerLong) {
    await synth(item.answerLong, join(dir, 'answer-long.mp3'))
  }
}
