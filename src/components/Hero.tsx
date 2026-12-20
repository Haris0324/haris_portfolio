import Image from 'next/image';
export default function Hero() {
  return <section id="home" className="hero shell">
    <div className="hero-copy">
      <div className="availability"><span /> Available for opportunities</div>
      <p className="eyebrow hero-kicker">Portfolio / Islamabad, Pakistan</p>
      <h1>Haris <span>Laeeq.</span></h1>
      <p className="hero-role">Software Engineer · Full-Stack Developer · AI Engineer</p>
      <p className="hero-description">I build production-ready web applications and intelligent AI systems with Next.js, MERN, Python and agentic workflows. My work spans backend architecture, AI integrations, cloud deployment and performance optimization.</p>
      <div className="actions"><a className="button primary" href="#projects">Explore projects <span aria-hidden="true">↗</span></a><a className="button secondary" href="#contact">Get in touch</a></div>
      <div className="socials"><a href="https://github.com/Haris0324" target="_blank" rel="noreferrer">GitHub ↗</a><a href="https://www.linkedin.com/in/haris-laeeq-888238341/" target="_blank" rel="noreferrer">LinkedIn ↗</a><a href="mailto:haris.laeeq0324@gmail.com">Email ↗</a></div>
    </div>
    <div className="portrait"><div className="portrait-image"><Image src="/haris.jpeg" alt="Haris Laeeq" fill priority sizes="(max-width: 760px) 75vw, 340px" /></div><div className="portrait-caption"><span>Syed Muhammad Haris Laeeq</span><span>Software Engineer</span></div></div>
  </section>;
}
