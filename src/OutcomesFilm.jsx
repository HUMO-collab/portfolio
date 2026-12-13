import { useEffect, useRef, useState } from 'react'

// Load the animation only when requested, so the portfolio stays light on mobile.
export default function OutcomesFilm() {
  const playerRef = useRef(null)
  const [source, setSource] = useState('')
  const [status, setStatus] = useState('idle')
  useEffect(() => {
    if (!source) return
    playerRef.current?.focus()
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
      <p>A visual exploration of how diagnosis and connected systems can create business value.</p>
      <p className="outcomes-note">Draft with sound effects; narration is pending. The chart and enquiry figures are illustrative, not client results.</p>
      <details className="outcomes-description">
        <summary>Read the visual description</summary>
        <p>Logos for AI and automation tools surround the words “Tools everywhere”. The animation shifts to outcomes, represented by coins and a bar chart. A diagram illustrates enquiries at risk and a fictional lost-enquiries counter. Cards then show a sequence: enquiry, diagnose, system and outcome. It closes by introducing Humo as an AI-native consultant and AI transformation partner. The chart and figures are examples, not measured results.</p>
      </details>
      {source ? (
        <video ref={playerRef} controls preload="metadata" src={source} playsInline aria-label="Outcomes, not just tools motion graphic draft" onError={() => { setSource(''); setStatus('error') }} />
      ) : (
        <button className="btn primary" type="button" onClick={loadFilm} disabled={status === 'loading'}>
          {status === 'loading' ? 'Loading video…' : status === 'error' ? 'Try loading video again' : 'Load motion graphic →'}
        </button>
      )}
      {status === 'ready' && <span className="outcomes-sr" role="status">Video loaded. Use the player controls to play.</span>}
      {status === 'error' && <p role="alert">The video could not be loaded. Please try again.</p>}
    </div>
  )
}
