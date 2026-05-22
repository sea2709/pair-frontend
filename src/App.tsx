import { useState } from 'react'
import type { ClothingAnalysis, ResultItem, SourceItem, Step } from './types'
import Nav from './components/Nav'
import UploadScreen from './components/UploadScreen'
import AnalyzingScreen from './components/AnalyzingScreen'
import ResultsScreen from './components/ResultsScreen'
import LookbookScreen from './components/LookbookScreen'
import { findMatch } from './lib/api'

export default function App() {
  const [step, setStep] = useState<Step>('upload')
  const [source, setSource] = useState<SourceItem | null>(null)
  const [captchaToken, setCaptchaToken] = useState<string | null>(null)
  const [analysis, setAnalysis] = useState<ClothingAnalysis | null>(null)
  const [matches, setMatches] = useState<ResultItem[]>([])
  const [selectedMatch, setSelectedMatch] = useState<ResultItem | null>(null)
  const [isFinding, setIsFinding] = useState(false)

  const advance = (target: Step) => setStep(target)

  const handleAnalysisComplete = (a: ClothingAnalysis, item: ResultItem | null) => {
    setSource(prev => prev ? { ...prev, name: a.name, desc: a.desc, tone: a.tone } : prev)
    setAnalysis(a)
    setMatches(item ? [item] : [])
    setStep('match')
  }

  const handleFindAnother = async () => {
    if (!analysis || isFinding) return
    setIsFinding(true)
    try {
      const exclude = matches.map(m => m.id)
      const item = await findMatch(analysis, exclude)
      if (item) setMatches(prev => [...prev, item])
    } finally {
      setIsFinding(false)
    }
  }

  const handleOpenLookbook = (match: ResultItem) => {
    setSelectedMatch(match)
    advance('lookbook')
  }

  const navStep: Step = step === 'analyzing' ? 'match' : step

  return (
    <>
      <Nav step={navStep} onStep={advance} hasItem={!!source} />

      {step === 'upload' && (
        <UploadScreen
          source={source}
          setSource={setSource}
          onContinue={(token) => { setCaptchaToken(token); advance('analyzing') }}
        />
      )}

      {step === 'analyzing' && source && captchaToken && (
        <AnalyzingScreen
          source={source}
          captchaToken={captchaToken}
          onComplete={handleAnalysisComplete}
          onBack={() => setStep('upload')}
        />
      )}

      {step === 'match' && source && (
        <ResultsScreen
          source={source}
          onContinue={advance}
          items={matches}
          onFindAnother={handleFindAnother}
          onOpenLookbook={handleOpenLookbook}
          isFinding={isFinding}
        />
      )}

      {step === 'match' && !source && (
        <div className="max-w-330 mx-auto px-8 pt-20 text-center">
          <h3 className="display font-medium text-[36px] m-0 mb-2">No piece uploaded yet</h3>
          <p className="text-muted m-0 mb-6">Start by uploading one item from your wardrobe.</p>
          <button className="btn" onClick={() => advance('upload')}>Go to upload</button>
        </div>
      )}

      {step === 'lookbook' && source && selectedMatch && (
        <LookbookScreen
          source={source}
          match={selectedMatch}
          onContinue={advance}
        />
      )}

      {step === 'lookbook' && (!source || !selectedMatch) && (
        <div className="max-w-330 mx-auto px-8 pt-20 text-center">
          <h3 className="display font-medium text-[36px] m-0 mb-2">Nothing to show yet</h3>
          <p className="text-muted m-0 mb-6">Upload a piece first, then open the lookbook from the match screen.</p>
          <button className="btn" onClick={() => advance('upload')}>Start over</button>
        </div>
      )}
    </>
  )
}
