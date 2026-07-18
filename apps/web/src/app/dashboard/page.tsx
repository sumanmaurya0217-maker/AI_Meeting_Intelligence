export default function DashboardPage() {
  return (
    <main style={{ minHeight: '100vh', padding: '2rem', background: '#07101f', color: 'white' }}>
      <section style={{ maxWidth: 1100, margin: '0 auto', display: 'grid', gap: '1.5rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <p style={{ textTransform: 'uppercase', letterSpacing: '0.3em', opacity: 0.7, margin: 0 }}>SalesPilot AI</p>
            <h1 style={{ margin: '0.4rem 0 0', fontSize: '2rem' }}>Revenue command center</h1>
          </div>
          <a href="/login" style={{ padding: '0.8rem 1rem', borderRadius: 999, background: '#4f8cff', color: 'white', textDecoration: 'none' }}>View auth flow</a>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
          {['Meeting intelligence', 'Pipeline health', 'Coaching insights', 'CRM sync'].map((item) => (
            <div key={item} style={{ background: 'rgba(255,255,255,0.08)', borderRadius: 20, padding: '1.25rem' }}>
              <h2 style={{ margin: '0 0 0.4rem', fontSize: '1rem' }}>{item}</h2>
              <p style={{ margin: 0, opacity: 0.8 }}>Ready for your next AI-driven revenue workflow.</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
