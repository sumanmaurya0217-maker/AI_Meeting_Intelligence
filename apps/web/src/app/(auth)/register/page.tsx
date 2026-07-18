"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { api } from '../../../lib/api';

export default function RegisterPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [organizationName, setOrganizationName] = useState('');
  const [error, setError] = useState('');

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');

    try {
      await api.register({ email, password, organizationName });
      router.push('/dashboard');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Register failed');
    }
  }

  return (
    <main style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#07101f', color: 'white', padding: '2rem' }}>
      <form onSubmit={onSubmit} style={{ width: '100%', maxWidth: 420, background: 'rgba(255,255,255,0.08)', borderRadius: 24, padding: '2rem', display: 'grid', gap: '1rem' }}>
        <h1 style={{ margin: 0, fontSize: '1.75rem' }}>Start your workspace</h1>
        <p style={{ margin: 0, opacity: 0.8 }}>Create your SalesPilot AI organization and get started.</p>
        <input value={organizationName} onChange={(event) => setOrganizationName(event.target.value)} placeholder="Organization name" required style={{ padding: '0.9rem', borderRadius: 12, border: '1px solid rgba(255,255,255,0.2)', background: '#0f2748', color: 'white' }} />
        <input value={email} onChange={(event) => setEmail(event.target.value)} placeholder="Email" type="email" required style={{ padding: '0.9rem', borderRadius: 12, border: '1px solid rgba(255,255,255,0.2)', background: '#0f2748', color: 'white' }} />
        <input value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Password" type="password" required style={{ padding: '0.9rem', borderRadius: 12, border: '1px solid rgba(255,255,255,0.2)', background: '#0f2748', color: 'white' }} />
        {error ? <p style={{ color: '#ff9fa8', margin: 0 }}>{error}</p> : null}
        <button type="submit" style={{ padding: '0.9rem', borderRadius: 12, border: 'none', background: '#4f8cff', color: 'white', cursor: 'pointer' }}>Create account</button>
        <a href="/login" style={{ textAlign: 'center', color: '#9ec5ff' }}>Already have an account?</a>
      </form>
    </main>
  );
}
