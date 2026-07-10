import { useState } from 'react';
import type { FormEvent } from 'react';
import './Contact.css';

export function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="contact container">
      <div className="contact-head">
        <span className="eyebrow">Say hello</span>
        <h1>Get in touch</h1>
        <p>Questions about an order, a product, or trading with us? Send a note — a real person reads every one.</p>
      </div>

      <div className="contact-grid">
        <div className="contact-info">
          <div className="info-block">
            <h3>Visit</h3>
            <p>Merkato, Addis Ababa, Ethiopia</p>
          </div>
          <div className="info-block">
            <h3>Hours</h3>
            <p>Monday – Saturday, 8:00 – 18:00</p>
            <p>Sunday, 9:00 – 15:00</p>
          </div>
          <div className="info-block">
            <h3>Reach us</h3>
            <p>hello@merkatostore.example</p>
            <p>+251 11 000 0000</p>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          {submitted ? (
            <div className="form-success">
              <h3>Message sent.</h3>
              <p>Thanks for reaching out — we'll get back to you within a day or two.</p>
              <button type="button" className="btn btn-outline" onClick={() => setSubmitted(false)}>
                Send another
              </button>
            </div>
          ) : (
            <>
              <label>
                Name
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                />
              </label>
              <label>
                Email
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                />
              </label>
              <label>
                Message
                <textarea
                  required
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                />
              </label>
              <button type="submit" className="btn btn-primary">Send message</button>
            </>
          )}
        </form>
      </div>
    </div>
  );
}
