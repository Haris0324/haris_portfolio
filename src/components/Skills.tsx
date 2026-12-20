const groups = [
  ['AI & machine learning', 'Python', 'LangChain', 'LangGraph', 'LLMs', 'RAG', 'Tool Calling', 'Embeddings', 'Vector Databases', 'PyTorch', 'Hugging Face', 'XGBoost', 'Scikit-learn', 'NLP', 'Semantic Search', 'AI Memory Management', 'Multi-Agent Workflows', 'Agentic AI', 'AI Agents', 'Prompt Engineering', 'Structured Outputs', 'Pandas', 'NumPy', 'Sentiment Analysis', 'Predictive Analytics'],
  ['Web development', 'JavaScript', 'React.js', 'Next.js', 'NestJS', 'Node.js', 'Express.js', 'FastAPI', 'HTML5', 'CSS3', 'Tailwind CSS', 'Vite', 'Dart', 'C++', 'Java', 'REST APIs', 'Backend Architecture'],
  ['Data & integrations', 'MongoDB', 'Mongoose', 'PostgreSQL', 'pgvector', 'Redis', 'JWT', 'Passport.js', 'NextAuth.js', 'Google OAuth', 'OAuth 2.0', 'RBAC', 'Stripe API', 'Webhooks', 'Google Calendar API', 'Google Meet', 'CryptoPanic API', 'WebSockets', 'Cloudinary', 'BeautifulSoup4', 'Feedparser', 'RSS Feeds', 'Web Scraping', 'PyMuPDF', 'python-docx', 'Pytest'],
  ['Cloud & tools', 'Docker', 'Kubernetes', 'AWS', 'AWS EC2', 'AWS Elastic Beanstalk', 'Minikube', 'Jenkins', 'CI/CD', 'Git', 'GitHub', 'Vercel', 'Render', 'SMTP', 'Postman', 'Swagger', 'Slack', 'ClickUp', 'Google Gemini AI']
];
const strengths = ['Problem-solving & critical thinking', 'Analytical thinking', 'Technical communication & presentation', 'Team collaboration', 'Cross-functional coordination', 'Adaptability & continuous learning', 'Time management & task prioritization', 'Self-learning & initiative', 'Attention to detail', 'Creative thinking', 'Agile collaboration', 'Accountability & ownership'];
export default function Skills() {
  return <section id="skills" className="section tinted"><div className="shell">
    <div className="section-heading"><p className="eyebrow">03 / Toolkit</p><h2>Skills & technologies</h2><p>Tools and strengths I bring to collaborative projects.</p></div>
    <div className="skills-grid">{groups.map(([title, ...items]) => <article className="info-card" key={title}><h3>{title}</h3><div className="tags">{items.map(t => <span key={t}>{t}</span>)}</div></article>)}</div>
    <article className="info-card extra"><h3>Professional strengths</h3><div className="tags">{strengths.map(t => <span key={t}>{t}</span>)}</div></article>
  </div></section>;
}
