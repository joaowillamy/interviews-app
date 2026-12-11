const base = import.meta.env.BASE_URL
export const audioUrl = (id: string, name: string) => `${base}audio/${id}/${name}.mp3`
export const sentenceFile = (i: number) => `s${String(i + 1).padStart(2, '0')}`
