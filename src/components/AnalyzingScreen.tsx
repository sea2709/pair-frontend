import { useEffect, useRef, useState } from 'react'
import type { ClothingAnalysis, ResultItem, SourceItem } from '../types'
import { analyzeClothing, findMatch } from '../lib/api'

interface AnalyzingScreenProps {
  source: SourceItem
  captchaToken: string
  onComplete: (analysis: ClothingAnalysis, item: ResultItem | null) => void
  onBack: () => void
}

type Phase = 'reading' | 'searching' | 'rejected' | 'error'

export default function AnalyzingScreen({ source, captchaToken, onComplete, onBack }: AnalyzingScreenProps) {
  const [phase, setPhase] = useState<Phase>('reading')
  const [analysis, setAnalysis] = useState<ClothingAnalysis | null>(null)
  const [errorMsg, setErrorMsg] = useState('')
  const ran = useRef(false)
  const cancelled = useRef(false)

  useEffect(() => {
    cancelled.current = false  // StrictMode re-mount clears the flag before the guard

    if (ran.current) return
    ran.current = true

    async function run() {
      try {
        const result = await analyzeClothing(source.imageUrl ?? '', captchaToken)
        if (cancelled.current) return

        if (!result.appropriate) {
          setPhase('rejected')
          setErrorMsg(result.rejectionReason ?? 'This item cannot be matched. Please upload an outer garment.')
          return
        }

        setAnalysis(result)
        setPhase('searching')

        const item = await findMatch(result)
        if (cancelled.current) return

        onComplete(result, item)
      } catch (err) {
        if (cancelled.current) return
        setPhase('error')
        setErrorMsg(err instanceof Error ? err.message : 'Something went wrong. Please try again.')
      }
    }

    run()
    return () => { cancelled.current = true }
  }, [])

  return (
    <div className="max-w-330 mx-auto px-8 pt-10.5 pb-30 max-sm:px-4.5 max-sm:pb-25">
      <div className="grid grid-cols-[1fr_1.3fr] max-[900px]:grid-cols-1 gap-16 items-start pt-4">

        {/* uploaded image */}
        <div className="aspect-4/5 relative overflow-hidden bg-surface border-[0.5px] border-line">
          {source.imageUrl && (
            <img
              src={source.imageUrl}
              alt={source.name}
              className="absolute inset-0 w-full h-full object-cover"
            />
          )}
          <div className="absolute top-3.5 right-3.5 bg-ink text-surface font-mono text-[9px] tracking-widest uppercase px-2.25 py-1.25">
            your piece
          </div>
        </div>

        {/* status panel */}
        <div className="flex flex-col gap-8 py-6 max-[900px]:py-0">

          {(phase === 'reading' || phase === 'searching') && (
            <>
              <div className="mono">
                {phase === 'reading' ? 'Step 01 — reading your piece' : 'Step 02 — finding a match'}
              </div>

              {/* progress bar */}
              <div className="h-px w-full bg-ink/10 relative overflow-hidden">
                <div className="absolute inset-y-0 w-2/5 bg-ink" style={{ animation: 'scan 2s ease-in-out infinite' }} />
              </div>

              {phase === 'reading' && (
                <div className="flex flex-col gap-4">
                  <h2 className="display font-normal text-[clamp(28px,4vw,52px)] leading-[1.08] tracking-[-0.02em] m-0">
                    Identifying the <i>piece</i> and its style…
                  </h2>
                  <p className="text-[14px] text-ink-2 max-w-[40ch]">
                    Checking category, palette, and material before searching for matches.
                  </p>
                </div>
              )}

              {phase === 'searching' && analysis && (
                <div className="flex flex-col gap-5">
                  <div>
                    <div className="label mb-2">Found</div>
                    <h2 className="display font-normal text-[clamp(28px,4vw,52px)] leading-[1.08] tracking-[-0.02em] m-0 italic">
                      {analysis.name}
                    </h2>
                    <p className="text-[14px] text-ink-2 mt-2 max-w-[40ch]">{analysis.desc}</p>
                  </div>

                  <div className="flex gap-2 flex-wrap">
                    {analysis.style.map(s => (
                      <span
                        key={s}
                        className="font-mono text-[9.5px] tracking-[0.1em] uppercase border-[0.5px] border-ink/30 px-2.5 py-1 text-ink-2"
                      >
                        {s}
                      </span>
                    ))}
                    {analysis.colors.map(c => (
                      <span
                        key={c}
                        className="font-mono text-[9.5px] tracking-[0.1em] uppercase border-[0.5px] border-ink/10 px-2.5 py-1 text-muted"
                      >
                        {c}
                      </span>
                    ))}
                  </div>

                  <p className="text-[13px] text-muted max-w-[38ch]">
                    Now searching our catalogue for complementary pieces…
                  </p>
                </div>
              )}
            </>
          )}

          {phase === 'rejected' && (
            <div className="flex flex-col gap-6">
              <div className="mono">Step 01 — review</div>
              <h2 className="display font-normal text-[clamp(28px,4vw,52px)] leading-[1.08] tracking-[-0.02em] m-0">
                This one <i>can't be styled.</i>
              </h2>
              <p className="text-[15px] text-ink-2 max-w-[42ch] leading-[1.5]">{errorMsg}</p>
              <button className="btn self-start" onClick={onBack}>
                Upload a different piece →
              </button>
            </div>
          )}

          {phase === 'error' && (
            <div className="flex flex-col gap-6">
              <div className="mono">Analysis failed</div>
              <h2 className="display font-normal text-[28px] leading-[1.1] tracking-[-0.02em] m-0 italic">
                Something went wrong.
              </h2>
              <p className="text-[14px] text-ink-2 max-w-[42ch] leading-[1.5]">{errorMsg}</p>
              <div className="flex gap-3">
                <button className="btn ghost" onClick={onBack}>Go back</button>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  )
}
