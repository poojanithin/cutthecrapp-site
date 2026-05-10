'use client';
import { useState, FormEvent } from 'react';

export default function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('All fields are required.');
      return;
    }
    setSending(true);
    setError('');

    try {
      const res = await fetch('https://api.sendgrid.com/v3/mail/send', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: 'Bearer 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',
        },
        body: JSON.stringify({
          personalizations: [{ to: [{ email: 'founder@cutthecrapp.me' }], subject: `[CutTheCrapp Contact] ${name}` }],
          from: { email: 'noreply@cutthecrapp.me', name: 'CutTheCrapp Contact Form' },
          reply_to: { email: email.trim(), name: name.trim() },
          content: [{ type: 'text/plain', value: `From: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}` }],
        }),
      });

      if (res.status === 202 || res.ok) {
        setSent(true);
      } else {
        setError('Failed to send. Please email founder@cutthecrapp.me directly.');
      }
    } catch {
      setError('Network error. Please email founder@cutthecrapp.me directly.');
    } finally {
      setSending(false);
    }
  };

  if (sent) {
    return (
      <main className="min-h-screen flex items-center justify-center p-6" style={{ background: '#f9fafb', fontFamily: "'Inter', sans-serif" }}>
        <div style={{ background: '#fff', borderRadius: 16, padding: 40, maxWidth: 480, width: '100%', textAlign: 'center', boxShadow: '0 4px 24px rgba(0,0,0,0.08)' }}>
          <div style={{ width: 56, height: 56, borderRadius: '50%', background: '#f0fdf4', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>
            <span style={{ fontSize: 24 }}>✓</span>
          </div>
          <h1 style={{ fontSize: 22, fontWeight: 700, color: '#111827', marginBottom: 8 }}>Message sent</h1>
          <p style={{ fontSize: 14, color: '#6b7280' }}>We'll get back to you within 24 hours.</p>
          <a href="/" style={{ display: 'inline-block', marginTop: 24, fontSize: 14, color: '#0F9B8E', fontWeight: 600, textDecoration: 'none' }}>← Back to home</a>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen flex items-center justify-center p-6" style={{ background: '#f9fafb', fontFamily: "'Inter', sans-serif" }}>
      <div style={{ background: '#fff', borderRadius: 16, padding: 40, maxWidth: 480, width: '100%', boxShadow: '0 4px 24px rgba(0,0,0,0.08)' }}>
        <h1 style={{ fontSize: 24, fontWeight: 700, color: '#111827', marginBottom: 4 }}>Get in touch</h1>
        <p style={{ fontSize: 14, color: '#6b7280', marginBottom: 28 }}>Questions, feedback, or partnership enquiries — we'd love to hear from you.</p>

        <form onSubmit={handleSubmit}>
          {error && <p style={{ color: '#dc2626', background: '#fef2f2', border: '1px solid #fecaca', borderRadius: 8, padding: '10px 14px', marginBottom: 16, fontSize: 13 }}>{error}</p>}

          <label style={{ display: 'flex', flexDirection: 'column', gap: 6, marginBottom: 16, fontSize: 14, fontWeight: 500, color: '#111827' }}>
            Name
            <input
              style={{ border: '1px solid #d1d5db', borderRadius: 8, padding: '10px 14px', fontSize: 15 }}
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              required
            />
          </label>

          <label style={{ display: 'flex', flexDirection: 'column', gap: 6, marginBottom: 16, fontSize: 14, fontWeight: 500, color: '#111827' }}>
            Email
            <input
              type="email"
              style={{ border: '1px solid #d1d5db', borderRadius: 8, padding: '10px 14px', fontSize: 15 }}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@company.com"
              required
            />
          </label>

          <label style={{ display: 'flex', flexDirection: 'column', gap: 6, marginBottom: 24, fontSize: 14, fontWeight: 500, color: '#111827' }}>
            Message
            <textarea
              style={{ border: '1px solid #d1d5db', borderRadius: 8, padding: '10px 14px', fontSize: 15, minHeight: 120, resize: 'vertical' }}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="How can we help?"
              required
            />
          </label>

          <button
            type="submit"
            disabled={sending}
            style={{ width: '100%', background: '#0F9B8E', color: '#fff', border: 'none', borderRadius: 8, padding: 14, fontSize: 16, fontWeight: 600, cursor: 'pointer', opacity: sending ? 0.6 : 1 }}
          >
            {sending ? 'Sending...' : 'Send message'}
          </button>
        </form>

        <p style={{ fontSize: 12, color: '#9ca3af', marginTop: 16, textAlign: 'center' }}>
          Or email us directly at <a href="mailto:founder@cutthecrapp.me" style={{ color: '#0F9B8E' }}>founder@cutthecrapp.me</a>
        </p>
      </div>
    </main>
  );
}
