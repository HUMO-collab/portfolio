import { useEffect, useState } from 'react'

export function navigate(to) {
  const previous = location.pathname + location.hash
  history.pushState({}, '', to)
  if (previous === location.pathname + location.hash && location.hash) {
    document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView({ behavior: 'auto', block: 'start' })
  }
  window.dispatchEvent(new Event('app:nav'))
}

export function useLoc() {
  const read = () => ({ path: location.pathname.replace(/\/+$/, '') || '/', hash: location.hash })
  const [loc, set] = useState(read)
  useEffect(() => {
    const on = () => set(read())
    window.addEventListener('popstate', on)
    window.addEventListener('app:nav', on)
    return () => { window.removeEventListener('popstate', on); window.removeEventListener('app:nav', on) }
  }, [])
  return loc
}

export function Link({ to, children, onClick, ...rest }) {
  const external = /^(https?:|mailto:|tel:)/.test(to)
  if (external) {
    const web = to.startsWith('http')
    return <a href={to} {...(web ? { target: '_blank', rel: 'noreferrer' } : {})} onClick={onClick} {...rest}>{children}</a>
  }
  return (
    <a
      href={to}
      onClick={(e) => {
        if (onClick) onClick(e)
        if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return
        e.preventDefault()
        navigate(to)
      }}
      {...rest}
    >
      {children}
    </a>
  )
}

/* scroll to top on a new page, or to the #anchor if there is one */
export function useScrollOnNav(path, hash) {
  useEffect(() => {
    if (!hash) { window.scrollTo({ top: 0, behavior: 'instant' }); return }
    let tries = 0
    const go = () => {
      const el = document.getElementById(decodeURIComponent(hash.slice(1)))
      if (el) { el.scrollIntoView({ behavior: 'auto', block: 'start' }); return }
      if (tries++ < 20) setTimeout(go, 50)
    }
    go()
  }, [path, hash])
}
