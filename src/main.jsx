import React, { lazy, Suspense, useEffect, useRef } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter, Link, NavLink, Route, Routes, useLocation, useNavigationType } from 'react-router-dom'
import Home from './pages/Home.jsx'
import { Loading, useTitle } from './components.jsx'
import './styles.css'

// The map (Leaflet) and the charts (Recharts) are loaded only when their page is opened:
// the home page stays light on a phone.
const MapPage = lazy(() => import('./pages/MapPage.jsx'))
const StationPage = lazy(() => import('./pages/StationPage.jsx'))
const ForecastPage = lazy(() => import('./pages/ForecastPage.jsx'))
const FleetPage = lazy(() => import('./pages/FleetPage.jsx'))
const About = lazy(() => import('./pages/About.jsx'))

const NAV = [
  ['/', 'Accueil'], ['/carte', 'Carte'], ['/prevision', 'Prévision'], ['/parc', 'Capteurs Aeria'], ['/a-propos', 'À propos'],
]

function NotFound() {
  useTitle('Page introuvable')
  return <><h1>Page introuvable</h1><p className="notice"><Link to="/">Retour à l'accueil</Link></p></>
}

function App() {
  const main = useRef(null)
  const { pathname } = useLocation()
  const navigation = useNavigationType()
  const shown = useRef(pathname)

  // The browser does not announce a page change made by the router: move the focus to the new content.
  useEffect(() => {
    if (shown.current === pathname) return
    shown.current = pathname
    main.current.focus({ preventScroll: true })
    if (navigation !== 'POP') window.scrollTo(0, 0)
  }, [pathname, navigation])

  // With the hash router, following "#contenu" would open a page of that name.
  const skip = (e) => {
    e.preventDefault()
    main.current.focus()
  }

  return (
    <>
      <a className="skip" href="#contenu" onClick={skip}>Aller au contenu</a>
      <header className="top">
        <div className="bar">
          <NavLink to="/" className="brand" aria-label="Aeria, accueil">
            <svg width="26" height="26" viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" rx="8" fill="var(--accent)" /><path d="M7 21c4-8 14-8 18 0M10 16c3-4 9-4 12 0" stroke="#fff" strokeWidth="2.5" fill="none" strokeLinecap="round" /><circle cx="16" cy="22" r="2.5" fill="#fff" /></svg>
            Aeria
          </NavLink>
          <nav aria-label="Navigation principale">
            {NAV.map(([to, label]) => <NavLink key={to} to={to} end>{label}</NavLink>)}
          </nav>
        </div>
      </header>
      <main id="contenu" ref={main} tabIndex={-1}>
        <Suspense fallback={<Loading />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/carte" element={<MapPage />} />
          <Route path="/station/:code" element={<StationPage />} />
          <Route path="/prevision" element={<ForecastPage />} />
          <Route path="/parc" element={<FleetPage />} />
          <Route path="/a-propos" element={<About />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        </Suspense>
      </main>
      <footer className="foot">
        Données : LCSQA / Geod'air (Licence Ouverte), Open-Meteo, © OpenStreetMap. Projet étudiant Aeria —{' '}
        <a href="https://github.com/brinis-aya/aeria">code source</a>.
      </footer>
    </>
  )
}

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <HashRouter><App /></HashRouter>
  </React.StrictMode>,
)
