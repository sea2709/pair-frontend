import { useRef, useState, type CSSProperties } from 'react'
import { useGoogleReCaptcha } from 'react-google-recaptcha-v3'
import type { SourceItem } from '../types'
import { SOURCE_ITEM } from '../data'
import PH from './PH'

interface UploadScreenProps {
  source: SourceItem | null
  setSource: (s: SourceItem | null) => void
  onContinue: (captchaToken: string) => void
}

export default function UploadScreen({
  source, setSource, onContinue,
}: UploadScreenProps) {
  const [over, setOver] = useState(false)
  const [verifying, setVerifying] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const { executeRecaptcha } = useGoogleReCaptcha()

  const accept = (file?: File) => {
    if (file) {
      setSource({
        ...SOURCE_ITEM,
        tone: '#d8c9b6',
        name: file.name.replace(/\.[^.]+$/, ''),
        desc: 'Uploaded piece',
        imageUrl: URL.createObjectURL(file),
      })
    } else {
      setSource(SOURCE_ITEM)
    }
  }

  const handleContinue = async () => {
    if (!executeRecaptcha) return
    setVerifying(true)
    try {
      const token = await executeRecaptcha('analyze')
      onContinue(token)
    } finally {
      setVerifying(false)
    }
  }

  return (
    <div className="max-w-330 mx-auto px-8 pt-10.5 pb-30 max-sm:px-4.5 max-sm:pb-25">
      <div className="grid grid-cols-[1fr_1fr] gap-16 items-start max-[900px]:grid-cols-1 max-[900px]:gap-10">

        {/* LEFT — text + CTA */}
        <div className="flex flex-col justify-between gap-12 pt-4">
          <div>
            <div className="mono mb-4.5">Step 01 — your piece</div>
            <h1 className="font-display font-normal text-[clamp(48px,6vw,96px)] leading-[0.96] tracking-[-0.02em] m-0 mb-6">
              Find the <i>pair</i> to a piece you already love.
            </h1>
            <p className="text-[16px] text-ink-2 max-w-[38ch] m-0">
              Upload one item. We&rsquo;ll find the perfect complement from our catalogue.
            </p>
          </div>

          <div className="pt-6 border-t-[0.5px] border-line">
            <button
              className="btn"
              disabled={!source?.imageUrl || verifying}
              onClick={handleContinue}
            >
              {verifying ? 'Verifying…' : 'See matches →'}
            </button>
          </div>
        </div>

        {/* RIGHT — upload area */}
        <div>
          {!source ? (
            <div
              className={`aspect-4/5 border border-dashed flex flex-col items-center justify-center p-8 text-center cursor-pointer transition-[background,border-color] duration-200 relative
                ${over ? 'bg-paper border-ink' : 'bg-surface border-line-strong'}`}
              onDragOver={(e) => { e.preventDefault(); setOver(true) }}
              onDragLeave={() => setOver(false)}
              onDrop={(e) => { e.preventDefault(); setOver(false); accept(e.dataTransfer.files[0]) }}
              onClick={() => inputRef.current?.click()}
            >
              <input
                ref={inputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => accept(e.target.files?.[0])}
              />
              <div className="font-display text-[48px] leading-none mb-4 text-ink">+</div>
              <h3 className="font-display text-[28px] font-medium m-0 mb-2">Drop a photograph</h3>
              <p className="m-0 text-[13px] text-muted max-w-[32ch]">
                Or click to browse. A flat-lay or hanging shot works best — clean background, good light.
              </p>
              <div className="absolute left-4.5 bottom-4.5 right-4.5 flex justify-between font-mono text-[9.5px] text-muted uppercase">
                <span>JPG · PNG · HEIC</span>
                <span>up to 12 MB</span>
              </div>
            </div>
          ) : (
            <div>
              <div className="aspect-4/5 relative overflow-hidden bg-surface border-[0.5px] border-line">
                {source.imageUrl ? (
                  <img
                    src={source.imageUrl}
                    alt={source.name}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                ) : (
                  <PH
                    tone={source.tone}
                    style={{ '--ph-tone': source.tone, position: 'absolute', inset: 0 } as CSSProperties}
                  />
                )}
                <div className="absolute top-3.5 right-3.5 bg-ink text-surface font-mono text-[9px] tracking-widest uppercase px-2.25 py-1.25">
                  your piece
                </div>
                <div className="absolute left-2.5 bottom-2.5 right-2.5 font-mono text-[9.5px] tracking-[0.08em] uppercase text-ink opacity-[0.78] mix-blend-multiply">
                  <span>{source.name.toLowerCase()}</span>
                </div>
              </div>
              <button className="btn ghost mt-3 w-full" onClick={() => setSource(null)}>
                Remove &amp; upload another
              </button>
            </div>
          )}
        </div>

      </div>
    </div>
  )
}
