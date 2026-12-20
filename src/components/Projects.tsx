const projects = [
  {
    name: 'FinTrack', type: 'Financial intelligence · 1 year', label: 'Visit live site',
    url: 'https://fin-track-nine-sigma.vercel.app/', color: 'mint',
    description: 'An AI-powered platform monitoring global market and Bitcoin news in real time. It analyzes sentiment and urgency, recognizes historical patterns, predicts potential market impact and delivers timely alerts.',
    highlights: ['Automated news collection and real-time alerts', 'Sentiment analysis, historical pattern recognition and predictive modeling'],
    tags: ['Python', 'PyTorch', 'Hugging Face', 'XGBoost', 'Scikit-learn', 'Pandas', 'NumPy', 'BeautifulSoup4', 'Feedparser', 'RSS', 'WebSockets', 'CryptoPanic API', 'NLP', 'Predictive analytics']
  },
  {
    name: 'Meridian Research Studio', type: 'Autonomous AI research · 2 months', label: 'View GitHub repo',
    url: 'https://github.com/Haris0324/Meridian-Research-Studio', color: 'violet',
    description: 'An autonomous research assistant that gathers information from web sources and uploaded documents, plans multi-step research and produces structured, source-backed reports with conversational context.',
    highlights: ['Multi-step planning and external tool integration', 'Retrieval-augmented generation and conversational context'],
    tags: ['Python', 'LangChain', 'LangGraph', 'FastAPI', 'Pydantic', 'LLM APIs', 'RAG', 'PostgreSQL', 'pgvector', 'Tavily', 'PyMuPDF', 'python-docx', 'Pytest']
  },
  {
    name: 'CV Genius AI', type: 'AI resume builder SaaS · 2 months', label: 'Visit live site',
    url: 'https://cv-genius-ai-ten.vercel.app/', color: 'blue',
    description: 'A full-stack SaaS platform that turns unstructured input into professional, ATS-optimized resumes with Google Gemini AI. Includes subscription billing, authentication, webhook automation and Redis-backed rate limiting.',
    highlights: ['Google Gemini generates structured ATS-friendly resume content', 'NextAuth supports OAuth and credential-based login', 'Stripe webhooks automate subscriptions and billing', 'Upstash Redis supports global rate limiting'],
    tags: ['Next.js', 'React.js', 'JavaScript', 'MongoDB', 'Mongoose', 'Gemini AI', 'Stripe', 'Redis', 'NextAuth.js', 'OAuth', 'REST APIs', 'Webhooks', 'Vercel']
  },
  {
    name: 'Cartify', type: 'Full-stack e-commerce · 1 month', label: 'Visit live site',
    url: 'https://cartify-frontend-khaki.vercel.app/', color: 'amber',
    description: 'A responsive MERN e-commerce platform with product management, search, filtering, reviews and an admin dashboard. It supports role-based access, Stripe payments, order webhooks and optimized REST APIs.',
    highlights: ['JWT, Passport.js and Google OAuth support role-based access', 'Stripe webhooks manage the order lifecycle', 'Product search, filtering, reviews and inventory dashboard', 'Optimized REST APIs and MongoDB schemas'],
    tags: ['React.js', 'Vite', 'Node.js', 'Express.js', 'MongoDB', 'Mongoose', 'Stripe', 'JWT', 'Passport.js', 'Google OAuth', 'Docker', 'Kubernetes', 'Jenkins', 'AWS EC2', 'Git', 'GitHub']
  }
];
export default function Projects() {
  return <section id="projects" className="section tinted"><div className="shell">
    <div className="section-heading"><p className="eyebrow">01 / Selected work</p><h2>Featured projects</h2><p>Explore my work in AI, financial intelligence and full-stack development.</p></div>
    <div className="project-grid">{projects.map((p, i) => <article className="project-card" key={p.name}>
      <div className={`project-art ${p.color}`} aria-hidden="true"><span className="art-grid" /><span className="art-symbol">{['◈', '⌘', '✳', '▦'][i]}</span><span className="art-index">0{i + 1} / PROJECT</span></div>
      <div className="project-body"><p className="project-type">{p.type}</p><h3>{p.name}</h3><p>{p.description}</p>
        <ul className="project-highlights">{p.highlights.map(h => <li key={h}>{h}</li>)}</ul>
        <div className="tags">{p.tags.map(t => <span key={t}>{t}</span>)}</div>
        <a className="project-link" href={p.url} target="_blank" rel="noreferrer">{p.label} <span aria-hidden="true">↗</span></a>
      </div>
    </article>)}</div>
  </div></section>;
}
