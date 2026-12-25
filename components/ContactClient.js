'use client';

import { useState } from 'react';
import { Send, CheckCircle2 } from 'lucide-react';

export default function ContactClient() {
  const [sent, setSent] = useState(false);
  const [errors, setErrors] = useState({});
  const [form, setForm] = useState({ name: '', email: '', subject: 'Order support', message: '' });
  const set = (k) => (e) => { setForm({ ...form, [k]: e.target.value }); setErrors({ ...errors, [k]: undefined }); };

  function submit(e) {
    e.preventDefault();
    const err = {};
    if (form.name.trim().length < 2) err.name = 'Please enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) err.email = 'Please enter a valid email.';
    if (form.message.trim().length < 10) err.message = 'Please write a little more (10+ characters).';
    setErrors(err);
    if (Object.keys(err).length) return;
    const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`);
    window.location.href = `mailto:hello@devixtech.example?subject=${encodeURIComponent(form.subject)}&body=${body}`;
    setSent(true);
  }

  if (sent) return (
    <div className="rounded-3xl bg-mist p-10 text-center" role="status">
      <CheckCircle2 className="mx-auto size-14 text-navy" aria-hidden="true" />
      <h2 className="mt-4 text-2xl font-bold text-navy-dark">Thanks — your email app should open</h2>
      <p className="mx-auto mt-2 max-w-md leading-7">Send the pre-filled message and we&apos;ll reply within one business day. Prefer direct email? hello@devixtech.example</p>
    </div>
  );

  const cls = (err) => `w-full rounded-2xl border bg-white px-4 py-3.5 outline-none transition focus:ring-4 ${err ? 'border-red-400 focus:ring-red-100' : 'border-slate-200 focus:border-navy focus:ring-navy/10'}`;
  return (
    <form onSubmit={submit} noValidate className="rounded-3xl border border-slate-200/80 p-7 sm:p-9">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="ct-name" className="mb-2 block font-semibold text-navy-dark">Name *</label>
          <input id="ct-name" value={form.name} onChange={set('name')} placeholder="Your name" autoComplete="name" className={cls(errors.name)} aria-invalid={!!errors.name} />
          {errors.name && <p className="mt-1.5 text-sm text-red-600">{errors.name}</p>}
        </div>
        <div>
          <label htmlFor="ct-email" className="mb-2 block font-semibold text-navy-dark">Email *</label>
          <input id="ct-email" type="email" value={form.email} onChange={set('email')} placeholder="you@example.com" autoComplete="email" className={cls(errors.email)} aria-invalid={!!errors.email} />
          {errors.email && <p className="mt-1.5 text-sm text-red-600">{errors.email}</p>}
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="ct-subject" className="mb-2 block font-semibold text-navy-dark">Topic</label>
          <select id="ct-subject" value={form.subject} onChange={set('subject')} className={cls()}>
            {['Order support', 'Returns & refunds', 'Product question', 'Wholesale / business', 'Something else'].map((s) => <option key={s}>{s}</option>)}
          </select>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="ct-message" className="mb-2 block font-semibold text-navy-dark">Message *</label>
          <textarea id="ct-message" rows={5} value={form.message} onChange={set('message')} placeholder="How can we help?" className={`${cls(errors.message)} resize-y`} aria-invalid={!!errors.message} />
          {errors.message && <p className="mt-1.5 text-sm text-red-600">{errors.message}</p>}
        </div>
      </div>
      <button type="submit" className="mt-7 inline-flex items-center gap-2 rounded-full bg-navy px-7 py-3.5 font-semibold text-white transition hover:bg-navy-dark">
        Send message <Send className="size-5" aria-hidden="true" />
      </button>
    </form>
  );
}
