import { useState, type CSSProperties } from 'react'
import type { ResultItem, SourceItem, Step } from '../types'
import PH from './PH'

interface ResultsScreenProps {
  source: SourceItem
  onContinue: (step: Step) => void
  items: ResultItem[]
  onFindAnother: () => void
  onOpenLookbook: (item: ResultItem) => void
  isFinding: boolean
}

export default function ResultsScreen({
  source, onContinue, items, onFindAnother, onOpenLookbook, isFinding,
}: ResultsScreenProps) {
  const [currentIndex, setCurrentIndex] = useState(0)

  const current = items[currentIndex]

  const handleFindAnother = () => {
    if (currentIndex < items.length - 1) {
      setCurrentIndex(i => i + 1)
    } else {
      onFindAnother()
    }
  }

  // When items grows (new match fetched), advance to the new one
  const lastIndex = items.length - 1
  if (items.length > 0 && currentIndex < lastIndex && !isFinding) {
    setCurrentIndex(lastIndex)
  }

  if (!current && !isFinding) {
    return (
      <div className="max-w-330 mx-auto px-8 pt-10.5 pb-30 max-sm:px-4.5">
        <div className="py-20 text-center flex flex-col items-center gap-5">
          <div className="mono">No pairs found</div>
          <p className="display italic text-[24px] text-ink-2 m-0 max-w-[36ch]">
            No complementary pairs were found in our catalogue.
          </p>
          <div className="flex gap-3 mt-2">
            <button className="btn ghost" onClick={onFindAnother}>Try again</button>
            <button className="btn ghost" onClick={() => onContinue('upload')}>Start over</button>
          </div>
        </div>
      </div>
    )
  }

  if (!current && isFinding) {
    return (
      <div className="max-w-330 mx-auto px-8 pt-10.5 pb-30 max-sm:px-4.5">
        <div className="py-20 text-center flex flex-col items-center gap-5">
          <div className="mono pulse">Searching for a match…</div>
        </div>
      </div>
    )
  }

  const fallbackNote = 'A considered complement — same tonal family, slight shift in texture.'

  return (
    <div className="max-w-330 mx-auto px-8 pt-10.5 pb-30 max-sm:px-4.5 max-sm:pb-25">
      {/* header */}
      <div className="mb-10 pb-5 border-b-[0.5px] border-ink">
        <div className="mono mb-3">Step 02 — one match at a time</div>
        <h2 className="display font-normal text-[clamp(36px,5vw,64px)] leading-[1.02] tracking-[-0.02em] m-0">
          This <i>goes with</i> yours.
        </h2>
        <div className="mono mt-2.5">
          Catalogue · match {currentIndex + 1} of {items.length}
        </div>
      </div>

      {/* spread */}
      <div className="grid grid-cols-[1fr_64px_1fr] max-[900px]:grid-cols-1 gap-6 items-start mb-12">
        {/* your piece */}
        <figure className="m-0 flex flex-col">
          <div className="mono mb-2.5">Your piece</div>
          <div className="aspect-4/5 w-full relative overflow-hidden border-[0.5px] border-line">
            {source.imageUrl ? (
              <img src={source.imageUrl} alt={source.name} className="absolute inset-0 w-full h-full object-cover" />
            ) : (
              <PH tone={source.tone} style={{ position: 'absolute', inset: 0 } as import('react').CSSProperties}>
                <div className="ph-id">SRC-01</div>
                <div className="ph-tag">
                  <span>{source.name.toLowerCase()}</span>
                  <span>uploaded</span>
                </div>
              </PH>
            )}
          </div>
          <figcaption>
            <h3 className="display font-medium text-[30px] m-0 mt-4 mb-1 italic">{source.name}</h3>
            <div className="mono">{source.desc}</div>
            <button
              className="mt-3.5 font-ui text-[10.5px] tracking-[0.14em] uppercase text-ink cursor-pointer bg-transparent border-0 border-b-[0.5px] border-ink py-1.5 self-start"
              onClick={() => onContinue('upload')}
            >
              Swap source ↺
            </button>
          </figcaption>
        </figure>

        {/* relation glyph */}
        <div className="flex flex-col items-center justify-center self-stretch pt-15 gap-3.5 max-[900px]:pt-0 max-[900px]:flex-row max-[900px]:gap-4.5">
          <span className="display italic text-[88px] max-[900px]:text-[48px] leading-none text-ink">&amp;</span>
          <span className="mono">{current!.match}% match</span>
        </div>

        {/* suggested pair */}
        <figure className="m-0 flex flex-col">
          <div className="mono mb-2.5">Suggested pair · {current!.brand}</div>
          {current!.imageUrl ? (
            <div className="aspect-4/5 w-full relative overflow-hidden border-[0.5px] border-line bg-surface">
              <img
                src={current!.imageUrl}
                alt={current!.name}
                className="absolute inset-0 w-full h-full object-cover"
                onError={e => { (e.currentTarget as HTMLImageElement).style.display = 'none' }}
              />
            </div>
          ) : (
            <PH tone={current!.tone} className="aspect-4/5 w-full">
              <div className="ph-id">{current!.brand.toUpperCase().slice(0, 3)}/{current!.id.toUpperCase()}</div>
              <div className="ph-tag">
                <span>{current!.kind.toLowerCase()}</span>
                <span>{current!.price}</span>
              </div>
            </PH>
          )}
          <figcaption>
            <div className="flex justify-between items-baseline gap-3 mt-4">
              <h3 className="display font-medium text-[30px] m-0 italic">{current!.name}</h3>
              <span className="mono text-[14px] text-ink">{current!.price}</span>
            </div>
            <div className="mono mt-1">{current!.brand} · {current!.desc}</div>
            {current!.productUrl && (
              <a
                href={current!.productUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-block font-ui text-[10.5px] tracking-[0.14em] uppercase text-ink border-b-[0.5px] border-ink pb-0.5"
              >
                View on site ↗
              </a>
            )}
          </figcaption>
        </figure>
      </div>

      {/* stylist note + actions */}
      <div className="grid grid-cols-[1.2fr_1fr] max-[900px]:grid-cols-1 gap-12 py-8 border-y-[0.5px] border-line">
        <div className="pr-6 border-r-[0.5px] border-line max-[900px]:pr-0 max-[900px]:border-r-0 max-[900px]:pb-6 max-[900px]:border-b-[0.5px]">
          <div className="label mb-2.5">Why this pairs</div>
          <p className="display italic font-normal text-[24px] leading-[1.32] m-0 text-ink">
            &ldquo;{current!.note ?? fallbackNote}&rdquo;
          </p>
        </div>

        <div>
          <div className="grid grid-cols-2 gap-y-4 gap-x-6 mb-6 pb-5 border-b-[0.5px] border-dashed border-line font-display italic text-[20px]">
            <div><div className="label not-italic">Category</div><div>{current!.kind}</div></div>
            <div><div className="label not-italic">Match</div><div>{current!.match}%</div></div>
            <div><div className="label not-italic">Price</div><div>{current!.price}</div></div>
            <div><div className="label not-italic">Brand</div><div>{current!.brand}</div></div>
          </div>

          <div className="flex gap-3">
            <button className="btn ghost flex-1" onClick={handleFindAnother} disabled={isFinding}>
              {isFinding ? 'Searching…' : 'Find another match →'}
            </button>
            <button className="btn flex-1" onClick={() => onOpenLookbook(current!)}>
              Open the lookbook →
            </button>
          </div>
        </div>
      </div>

      {/* previous matches strip */}
      {items.length > 1 && (
        <div className="mt-8 flex flex-col gap-3">
          <span className="mono">Previous matches</span>
          <div className="grid grid-cols-4 max-sm:grid-cols-2 gap-2.5">
            {items.filter((_, i) => i !== currentIndex).slice(0, 4).map(it => (
              <div
                key={it.id}
                className="aspect-3/4 relative overflow-hidden cursor-pointer transition-[transform,opacity] duration-150 opacity-70 hover:opacity-100 hover:-translate-y-0.5 border-[0.5px] border-line bg-surface"
                onClick={() => setCurrentIndex(items.indexOf(it))}
              >
                {it.imageUrl ? (
                  <img
                    src={it.imageUrl}
                    alt={it.name}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                ) : (
                  <div
                    className="ph absolute inset-0"
                    style={{ '--ph-tone': it.tone } as CSSProperties}
                  />
                )}
                <div className="absolute bottom-1.5 left-1.5 right-1.5 font-mono text-[8.5px] text-surface uppercase tracking-wide bg-ink/60 px-1.5 py-0.5 truncate">
                  {it.kind.toLowerCase()}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
