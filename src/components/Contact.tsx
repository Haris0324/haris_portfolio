'use client';
import { useState, type FormEvent } from 'react';
export default function Contact() {
  const [ready, setReady] = useState(false);
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = encodeURIComponent(String(data.get('subject') || 'Portfolio enquiry'));
    const body = encodeURIComponent(`Hello Haris,

${data.get('message')}

${data.get('name')}
${data.get('email')}`);
    window.location.href = `mailto:haris.laeeq0324@gmail.com?subject=${subject}&body=${body}`;
    setReady(true);
  }
  return <section id="contact" className="section tinted"><div className="shell contact-layout">
    <div><p className="eyebrow">05 / Get in touch</p><h2>Let’s connect.</h2><p className="contact-intro">Have a project, opportunity or question? Send me a message and let’s start a conversation.</p>
      <div className="contact-details"><a href="mailto:haris.laeeq0324@gmail.com">haris.laeeq0324@gmail.com</a><a href="tel:+923340003180">+92 334 0003180</a><a href="https://www.linkedin.com/in/haris-laeeq-888238341/" target="_blank" rel="noreferrer">LinkedIn ↗</a><a href="https://github.com/Haris0324" target="_blank" rel="noreferrer">GitHub ↗</a></div>
    </div>
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="form-row"><label>Your name<input name="name" required autoComplete="name" placeholder="Haris Laeeq" maxLength={100} /></label><label>Email address<input name="email" required type="email" autoComplete="email" placeholder="haris-laeeq@gmail.com" maxLength={254} /></label></div>
      <label>Subject<input name="subject" required placeholder="Project enquiry" maxLength={150} /></label>
      <label>Message<textarea name="message" required rows={5} placeholder="Tell me a little about your project..." maxLength={3000} /></label>
      <button className="button primary" type="submit">Compose email ↗</button>
      <p className="form-note" role="status">{ready ? 'Your email app should open with your message. Please send it from there.' : 'Opens your email app with the message addressed to me.'}</p>
    </form>
  </div></section>;
}
