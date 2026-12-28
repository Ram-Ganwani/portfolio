import { useEffect, useState } from 'react'
import { photoUrl, profile } from '../data/profile'

export default function Avatar() {
  const [open, setOpen] = useState(false)
  const [failed, setFailed] = useState(false)

  // Close the enlarged photo with the Escape key
  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  // Show initials until the photo file exists
  if (failed) {
    return (
      <div className="avatar" style={{ display: 'grid', placeItems: 'center', cursor: 'default' }} aria-hidden="true">
        RG
      </div>
    )
  }

  return (
    <>
      <button type="button" className="avatar rise" onClick={() => setOpen(true)} aria-label="View profile photo">
        <img src={photoUrl} alt={`Portrait of ${profile.name}`} onError={() => setFailed(true)} />
      </button>
      {open && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label="Profile photo" onClick={() => setOpen(false)}>
          <img src={photoUrl} alt={`Portrait of ${profile.name}`} />
        </div>
      )}
    </>
  )
}
