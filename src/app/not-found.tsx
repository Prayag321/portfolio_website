import Link from 'next/link'

export default function NotFound() {
  return (
    <main
      style={{
        minHeight: '100svh',
        display: 'grid',
        placeItems: 'center',
        padding: '24px',
        background: '#120400',
        color: '#ffffff',
        textAlign: 'center',
      }}
    >
      <div>
        <p style={{ color: '#ff8a1f', fontSize: '12px', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
          404
        </p>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 5vw, 3.5rem)', margin: '10px 0' }}>
          Page not found
        </h1>
        <p style={{ color: 'rgba(255,255,255,0.72)', marginBottom: '24px' }}>
          The page you requested does not exist.
        </p>
        <Link className="btn btn--flame" href="/">
          Back to Portfolio
        </Link>
      </div>
    </main>
  )
}
