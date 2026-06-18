import { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { useLang } from '../i18n/language';
import { sendContact } from '../lib/api';

type Status = { type: 'idle' | 'success' | 'error'; message?: string };

export function Contact() {
  const { c } = useLang();
  const { profile, contact } = c;

  const [form, setForm] = useState({ name: '', email: '', message: '', company: '' });
  const [status, setStatus] = useState<Status>({ type: 'idle' });

  const mutation = useMutation({
    mutationFn: sendContact,
    onSuccess: (res) => {
      setStatus({ type: 'success', message: res.message });
      setForm({ name: '', email: '', message: '', company: '' });
    },
    onError: (err: Error) => {
      setStatus({ type: 'error', message: err.message });
    },
  });

  const update =
    (field: keyof typeof form) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setForm((f) => ({ ...f, [field]: e.target.value }));
    };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus({ type: 'idle' });
    mutation.mutate(form);
  };

  return (
    <section id="contact" className="contact">
      <div className="wrap">
        <div className="sec-head reveal" style={{ marginBottom: '26px' }}>
          <span className="sec-id">{contact.head.id}</span>
          <span className="sec-note" style={{ marginLeft: 0 }}>
            {contact.head.note}
          </span>
        </div>

        <h2 className="reveal">
          {contact.line1}
          <br />
          {contact.line2} <span className="g">{contact.green}</span>
        </h2>
        <p className="sub reveal">{contact.sub}</p>

        <div className="contact-grid">
          <form className="contact-form reveal" onSubmit={onSubmit} noValidate>
            <label className="field">
              <span>{contact.fName}</span>
              <input
                type="text"
                value={form.name}
                onChange={update('name')}
                placeholder={contact.pName}
                required
                minLength={2}
              />
            </label>
            <label className="field">
              <span>{contact.fEmail}</span>
              <input
                type="email"
                value={form.email}
                onChange={update('email')}
                placeholder={contact.pEmail}
                required
              />
            </label>
            <label className="field">
              <span>{contact.fMessage}</span>
              <textarea
                value={form.message}
                onChange={update('message')}
                placeholder={contact.pMessage}
                rows={4}
                required
                minLength={10}
              />
            </label>

            {/* Honeypot — hidden from humans, catches bots. */}
            <input
              type="text"
              tabIndex={-1}
              autoComplete="off"
              className="hp"
              value={form.company}
              onChange={update('company')}
              aria-hidden="true"
            />

            <button type="submit" className="submit" disabled={mutation.isPending}>
              {mutation.isPending ? contact.sending : contact.submit}
            </button>

            {status.type === 'success' && (
              <div className="form-msg ok">✓ {status.message}</div>
            )}
            {status.type === 'error' && (
              <div className="form-msg err">✗ {status.message}</div>
            )}
          </form>

          <div className="links reveal">
            <a className="lk primary" href={`mailto:${profile.email}`}>
              ✦ {profile.email}
            </a>
            <a className="lk" href={profile.linkedin} target="_blank" rel="noopener">
              in · linkedin
            </a>
            <a className="lk" href={profile.cv} download>
              ↓ {c.hero.ctaCv}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
