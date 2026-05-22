import type { Step } from '../types'

interface NavProps {
  step: Step
  onStep: (s: Step) => void
  hasItem: boolean
}

const STEPS = [
  { id: 'upload'   as Step, label: 'Upload',   n: '01' },
  { id: 'match'    as Step, label: 'Match',    n: '02' },
  { id: 'lookbook' as Step, label: 'Lookbook', n: '03' },
]

export default function Nav({ step, onStep, hasItem }: NavProps) {
  const stepIdx = STEPS.findIndex(s => s.id === step)
  return (
    <nav className="sticky top-0 z-20 flex items-center justify-between px-8 py-4.5 max-sm:px-4.5 backdrop-blur-md border-b border-b-[0.5px] border-line bg-bg/90">
      <div
        className="font-display italic text-[22px] tracking-tight cursor-pointer"
        onClick={() => onStep('upload')}
      >
        Pair<b className="not-italic font-medium text-4.5 tracking-[0.04em] ml-0.5">.</b>
      </div>

      <div className="hidden sm:flex gap-7 items-center">
        {STEPS.map((s, i) => {
          const enabled = i === 0 || (i >= 1 && hasItem)
          const active = s.id === step
          const done = i < stepIdx
          return (
            <div
              key={s.id}
              className={`flex items-center gap-2 text-[11px] tracking-[0.14em] uppercase select-none ${active ? 'text-ink' : 'text-muted'}`}
              style={{ opacity: enabled ? 1 : 0.4, cursor: enabled ? 'pointer' : 'not-allowed' }}
              onClick={() => enabled && onStep(s.id)}
            >
              <span className={`font-mono text-[10px] border-[0.5px] w-4.5 h-4.5 rounded-full inline-flex items-center justify-center
                ${active ? 'bg-ink text-surface border-ink' : done ? 'text-ink border-ink' : 'text-muted border-line'}`}>
                {s.n}
              </span>
              <span>{s.label}</span>
            </div>
          )
        })}
      </div>

      <div className="flex gap-3.5 items-center">
        <span className="mono">
          {new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }).toUpperCase()}
        </span>
      </div>
    </nav>
  )
}
