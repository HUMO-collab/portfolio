import { useEffect, useRef, useState } from 'react'
import { motionLogos } from './motionLogos'

// Load the animation only when requested, so the portfolio stays light on mobile.
export default function OutcomesFilm() {
  const playerRef = useRef(null)
  const [motionPaused, setMotionPaused] = useState(false)
  const [source, setSource] = useState('')
  const [status, setStatus] = useState('idle')
  useEffect(() => {
    if (!source) return
    playerRef.current?.focus()
    playerRef.current?.play().catch(() => {})
    return () => URL.revokeObjectURL(source)
  }, [source])

  async function loadFilm() {
    if (status === 'loading') return
    setStatus('loading')
    try {
      const response = await fetch('/media/outcomes-draft.base64.txt')
      if (!response.ok) throw new Error('Video unavailable')
      const encoded = (await response.text()).trim()
      const bytes = Uint8Array.from(atob(encoded), c => c.charCodeAt(0))
      setSource(URL.createObjectURL(new Blob([bytes], { type: 'video/mp4' })))
      setStatus('ready')
    } catch {
      setStatus('error')
    }
  }

  return (
    <div className="outcomes-film card">
      <div className="eyebrow">Motion graphic · draft</div>
      <h3 className="serif">Outcomes, not just tools.</h3>
      <p>I diagnose the bottleneck, connect the right tools and build around the outcome that matters.</p>
      <div className="outcomes-flow" data-paused={motionPaused} aria-label="AI and automation tools connected through diagnosis to a business outcome">
        <div className="outcomes-logo-grid" aria-label="Examples of tools in the AI and automation landscape">
          {motionLogos.map((logo, i) => (
            <div className="outcomes-logo" key={logo.name} style={{ '--i': i }}>
              <img src={logo.src} alt="" />
              <span>{logo.name}</span>
            </div>
          ))}
        </div>
        <div className="outcomes-connector" aria-hidden="true"><span /></div>
        <div className="outcomes-result">
          <span className="eyebrow">The point</span>
          <strong className="serif">Business value.</strong>
          <span>Diagnose → Design → Deliver</span>
        </div>
      </div>
      <button className="outcomes-motion-toggle" type="button" aria-pressed={motionPaused} onClick={() => setMotionPaused(!motionPaused)}>{motionPaused ? 'Resume animation' : 'Pause animation'}</button>
      <p className="outcomes-attribution">Tool logos belong to their respective owners; no endorsement is implied.</p>
      <p className="outcomes-note">Draft with sound effects; narration is pending. The chart and enquiry figures are illustrative, not client results.</p>
      <details className="outcomes-description">
        <summary>Read the visual description</summary>
        <p>Logos for AI and automation tools surround the words “Tools everywhere”. The animation shifts to outcomes, represented by coins and a bar chart. A diagram illustrates enquiries at risk and a fictional lost-enquiries counter. Cards then show a sequence: enquiry, diagnose, system and outcome. It closes by introducing Humo as an AI-native consultant and AI transformation partner. The chart and figures are examples, not measured results.</p>
      </details>
      {source ? (
        <video ref={playerRef} controls preload="metadata" src={source} playsInline aria-label="Outcomes, not just tools motion graphic draft" onError={() => { setSource(''); setStatus('error') }} />
      ) : (
        <button className="btn primary" type="button" onClick={loadFilm} disabled={status === 'loading'}>
          {status === 'loading' ? 'Loading video…' : status === 'error' ? 'Try loading video again' : 'Play motion graphic draft →'}
        </button>
      )}
      {status === 'ready' && <span className="outcomes-sr" role="status">Video loaded. Use the player controls to play.</span>}
      {status === 'error' && <p role="alert">The video could not be loaded. Please try again.</p>}
    </div>
  )
}
