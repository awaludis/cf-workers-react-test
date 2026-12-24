import { useEffect, useState } from 'react'
import './App.css'

type RouteItem = {
  path: string
  label: string
  title: string
  summary: string
}

const ROUTES: RouteItem[] = [
  {
    path: '/',
    label: 'Home',
    title: 'Root Route (/)',
    summary:
      'Halaman utama disajikan langsung dari Cloudflare Workers Static Assets.',
  },
  {
    path: '/about',
    label: 'About',
    title: 'Client Route (/about)',
    summary:
      'Coba refresh browser di URL ini setelah deploy untuk memastikan SPA fallback (single-page-application) bekerja tanpa 404.',
  },
  {
    path: '/status',
    label: 'Status',
    title: 'Deployment Check (/status)',
    summary:
      'Semua aset statis ter-bundle oleh Vite dan siap didistribusikan di jaringan edge Cloudflare.',
  },
]

function getRouteInfo(pathname: string): RouteItem {
  const matched = ROUTES.find((route) => route.path === pathname)
  if (matched) {
    return matched
  }
  return {
    path: pathname,
    label: 'Custom',
    title: `SPA Fallback Route (${pathname})`,
    summary:
      'Path ini tidak ada sebagai file statis, namun tetap ditangani oleh index.html berkat not_found_handling: "single-page-application".',
  }
}

export default function App() {
  const [pathname, setPathname] = useState<string>(() => window.location.pathname)
  const [count, setCount] = useState<number>(0)
  const [now, setNow] = useState<string>(() => new Date().toLocaleTimeString())

  useEffect(() => {
    const onPopState = () => setPathname(window.location.pathname)
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  useEffect(() => {
    const timer = window.setInterval(() => {
      setNow(new Date().toLocaleTimeString())
    }, 1000)
    return () => window.clearInterval(timer)
  }, [])

  const navigate = (nextPath: string) => {
    if (nextPath === pathname) return
    window.history.pushState({}, '', nextPath)
    setPathname(nextPath)
  }

  const activeRoute = getRouteInfo(pathname)

  return (
    <main className="page">
      <section className="hero">
        <div className="hero-top">
          <span className="badge">Cloudflare Workers · Static Assets</span>
          <span className="status-pill">
            <span className="status-dot" aria-hidden="true" />
            SPA Ready
          </span>
        </div>
        <h1>React + Vite Deployment Test</h1>
        <p>
          Test project minimalis untuk memverifikasi build, routing SPA, dan
          deployment ke Cloudflare Workers Static Assets menggunakan{' '}
          <code>@cloudflare/vite-plugin</code> dan{' '}
          <code>cloudflare.config.ts</code>.
        </p>
      </section>

      <section className="grid">
        <article className="card">
          <h2>SPA Routing Test</h2>
          <p className="card-desc">
            Pindah route via History API lalu refresh halaman setelah deploy
            untuk memverifikasi SPA fallback.
          </p>
          <div className="nav-pills" role="navigation" aria-label="SPA routes">
            {ROUTES.map((route) => (
              <button
                key={route.path}
                type="button"
                className={`nav-btn ${pathname === route.path ? 'active' : ''}`}
                onClick={() => navigate(route.path)}
              >
                {route.label}
              </button>
            ))}
            <button
              type="button"
              className={`nav-btn ${
                !ROUTES.some((route) => route.path === pathname) ? 'active' : ''
              }`}
              onClick={() => navigate('/test/deep-link')}
            >
              Deep Link
            </button>
          </div>
          <div className="route-box">
            <strong>{activeRoute.title}</strong>
            <span>{activeRoute.summary}</span>
          </div>
        </article>

        <article className="card">
          <h2>Interactive State Check</h2>
          <p className="card-desc">
            Verifikasi hydration dan state client-side React berjalan normal.
          </p>
          <div className="counter-row">
            <button
              type="button"
              className="primary-btn"
              onClick={() => setCount((value) => value + 1)}
            >
              Klik Count: {count}
            </button>
            {count > 0 && (
              <button
                type="button"
                className="ghost-btn"
                onClick={() => setCount(0)}
              >
                Reset
              </button>
            )}
          </div>
          <dl className="meta-list">
            <div className="meta-item">
              <dt>Origin</dt>
              <dd>{window.location.origin}</dd>
            </div>
            <div className="meta-item">
              <dt>Pathname</dt>
              <dd>
                <code>{pathname}</code>
              </dd>
            </div>
            <div className="meta-item">
              <dt>Build Mode</dt>
              <dd>{import.meta.env.MODE}</dd>
            </div>
            <div className="meta-item">
              <dt>Local Clock</dt>
              <dd>{now}</dd>
            </div>
          </dl>
        </article>
      </section>

      <section className="card">
        <h2>Deploy Checklist</h2>
        <ol className="checklist">
          <li>
            Hubungkan repo GitHub ini di{' '}
            <strong>Cloudflare Dashboard &rarr; Workers &amp; Pages &rarr; Create &rarr; Workers</strong>{' '}
            (Workers Builds).
          </li>
          <li>
            Gunakan build command <code>npm run build</code> dan deploy command{' '}
            <code>npx cf deploy --prebuilt</code>.
          </li>
          <li>
            Atau deploy langsung dari terminal lokal dengan{' '}
            <code>npm run deploy</code> setelah <code>npx cf auth login</code>.
          </li>
        </ol>
      </section>

      <footer className="footer">
        Built with React 19 + Vite + TypeScript for Cloudflare Workers Static
        Assets.
      </footer>
    </main>
  )
}
