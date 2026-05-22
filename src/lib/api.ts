import type { ClothingAnalysis, ResultItem } from '../types'

async function handleResponse<T>(res: Response): Promise<T> {
  if (!res.ok) {
    const body = await res.json().catch(() => ({})) as { message?: string }
    throw new Error(body.message ?? `Server error ${res.status}`)
  }
  return res.json() as Promise<T>
}

export async function analyzeClothing(imageObjectUrl: string, captchaToken: string): Promise<ClothingAnalysis> {
  const blob = await fetch(imageObjectUrl).then(r => r.blob())
  const form = new FormData()
  form.append('image', blob, 'upload.jpg')
  form.append('g-recaptcha-response', captchaToken)

  const res = await fetch('/api/analyze', { method: 'POST', body: form })
  return handleResponse<ClothingAnalysis>(res)
}

export async function generateLook(
  sourceObjectUrl: string,
  matchImageUrl: string | undefined,
  sourceName: string,
  matchName: string,
): Promise<string | null> {
  const blob = await fetch(sourceObjectUrl).then(r => r.blob())
  const sourceImageMime = blob.type || 'image/jpeg'
  const sourceImage = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve((reader.result as string).split(',')[1])
    reader.onerror = reject
    reader.readAsDataURL(blob)
  })

  const res = await fetch('/api/generate-look', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ sourceImage, sourceImageMime, matchImageUrl, sourceName, matchName }),
  })
  if (!res.ok) return null
  const data = await res.json() as { imageUrl: string | null }
  return data.imageUrl
}

export async function findMatch(
  analysis: ClothingAnalysis,
  exclude: string[] = [],
): Promise<ResultItem | null> {
  const res = await fetch('/api/matches', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ analysis, exclude }),
  })
  return handleResponse<ResultItem | null>(res)
}
