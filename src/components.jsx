import { useEffect, useId } from 'react'
import { LEVELS, level, pollutantLabel } from './atmo.js'

/** Name of the page in the browser tab, also read by screen readers after a navigation. */
export function useTitle(title) {
  useEffect(() => { document.title = `${title} · Aeria` }, [title])
}

/** ATMO level as a coloured pill with its label: colour never carries the meaning alone. */
export function IndexBadge({ index, size = 'md', responsible }) {
  const lv = level(index)
  return (
    <span className={`badge badge-${size}`} style={{ background: lv.color, color: lv.ink }}>
      {lv.level ? <b aria-hidden="true">{lv.level}</b> : null}
      <span>{lv.label}</span>
      {responsible ? <span className="badge-resp">· {pollutantLabel(responsible)}</span> : null}
    </span>
  )
}

export function Legend({ compact = false }) {
  return (
    <ul className={`legend ${compact ? 'legend-compact' : ''}`} aria-label="Échelle de l'indice ATMO">
      {LEVELS.map((l) => (
        <li key={l.level}>
          <span className="swatch" style={{ background: l.color }} aria-hidden="true" />
          {l.label}
        </li>
      ))}
    </ul>
  )
}

/** One choice among a few, as native radio buttons: one Tab stop, arrow keys to change. options: [value, text][] */
export function Segmented({ label, options, value, onChange }) {
  const name = useId()
  return (
    <div className="segmented" role="radiogroup" aria-label={label}>
      {options.map(([v, text]) => (
        <label key={v}>
          <input type="radio" name={name} checked={v === value} onChange={() => onChange(v)} />
          <span>{text}</span>
        </label>
      ))}
    </div>
  )
}

/** Table that scrolls sideways on a phone: focusable, so that the keyboard can scroll it too. */
export function TableWrap({ label, children }) {
  return <div className="table-wrap" role="region" aria-label={label} tabIndex={0}>{children}</div>
}

export function Tile({ value, label, hint }) {
  return (
    <div className="tile">
      <div className="tile-value">{value}</div>
      <div className="tile-label">{label}</div>
      {hint ? <div className="tile-hint">{hint}</div> : null}
    </div>
  )
}

export function Loading({ error, retry }) {
  if (error) {
    return (
      <div className="notice" role="alert">
        <p className="error">Données indisponibles : {String(error.message ?? error)}</p>
        <button type="button" className="btn" onClick={retry}>Réessayer</button>
      </div>
    )
  }
  return <p className="notice" role="status">Chargement des données…</p>
}
