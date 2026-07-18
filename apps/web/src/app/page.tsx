export default function HomePage() {
  return (
    <main style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #07101f, #0f2748)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem' }}>
      <section style={{ maxWidth: 900, width: '100%', background: 'rgba(255,255,255,0.08)', backdropFilter: 'blur(16px)', borderRadius: 24, padding: '2.5rem', boxShadow: '0 20px 60px rgba(0,0,0,0.25)' }}>
        <p style={{ textTransform: 'uppercase', letterSpacing: '0.3em', opacity: 0.7 }}>SalesPilot AI</p>
        <h1 style={{ fontSize: 'clamp(2.2rem, 4vw, 3.4rem)', margin: '0.75rem 0' }}>AI-native meeting intelligence for revenue teams</h1>
        <p style={{ fontSize: '1.05rem', lineHeight: 1.7, opacity: 0.9 }}>
          Capture every customer conversation, extract structured insights, forecast pipeline health, and coach your team with production-ready automation.
        </p>
        <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem', flexWrap: 'wrap' }}>
          <a href="/register" style={{ background: '#4f8cff', color: 'white', padding: '0.8rem 1.2rem', borderRadius: 999, textDecoration: 'none' }}>Start free</a>
          <a href="/login" style={{ border: '1px solid rgba(255,255,255,0.2)', color: 'white', padding: '0.8rem 1.2rem', borderRadius: 999, textDecoration: 'none' }}>Sign in</a>
        </div>
      </section>
    </main>
  );
}
