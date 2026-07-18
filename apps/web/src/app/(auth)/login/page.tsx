"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { api } from '../../../lib/api';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');

    try {
      await api.login({ email, password });
      router.push('/dashboard');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Login failed');
    }
  }

  return (
    <main style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#07101f', color: 'white', padding: '2rem' }}>
      <form onSubmit={onSubmit} style={{ width: '100%', maxWidth: 420, background: 'rgba(255,255,255,0.08)', borderRadius: 24, padding: '2rem', display: 'grid', gap: '1rem' }}>
        <h1 style={{ margin: 0, fontSize: '1.75rem' }}>Welcome back</h1>
        <p style={{ margin: 0, opacity: 0.8 }}>Access your revenue intelligence workspace.</p>
        <input value={email} onChange={(event) => setEmail(event.target.value)} placeholder="Email" type="email" required style={{ padding: '0.9rem', borderRadius: 12, border: '1px solid rgba(255,255,255,0.2)', background: '#0f2748', color: 'white' }} />
        <input value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Password" type="password" required style={{ padding: '0.9rem', borderRadius: 12, border: '1px solid rgba(255,255,255,0.2)', background: '#0f2748', color: 'white' }} />
        {error ? <p style={{ color: '#ff9fa8', margin: 0 }}>{error}</p> : null}
        <button type="submit" style={{ padding: '0.9rem', borderRadius: 12, border: 'none', background: '#4f8cff', color: 'white', cursor: 'pointer' }}>Sign in</button>
        <a href="/register" style={{ textAlign: 'center', color: '#9ec5ff' }}>Create an account</a>
      </form>
    </main>
  );
}
