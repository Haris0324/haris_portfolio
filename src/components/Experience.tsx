const roles = [
  { title: 'Software Development Intern', company: 'LantroTech', date: 'July 2026 – September 2026', location: 'Gulberg Greens, Islamabad',
    points: [
      'Contributed to Chronos, a conference room booking management system for reservations, scheduling conflicts and resource management.',
      'Developed responsive interfaces with Next.js and React and implemented NestJS services, RESTful APIs and business logic with PostgreSQL.',
      'Worked on authentication, authorization, database relationships and scalable backend architecture. Used Swagger/OpenAPI, Git, GitHub and Docker.',
      'Explored Google OAuth, Calendar and Meet integrations for scheduling and meeting link generation. Coordinated tasks in Slack and ClickUp.',
      'Participated in mentor meetings, technical presentations and hands-on projects, collaborating across teams and incorporating feedback.'
    ] },
  { title: 'Software Development Intern (MERN Stack)', company: 'DHA Multan, Software Department', date: 'July 2025 – August 2025', location: 'DHA Multan',
    points: [
      'Built OLX-style classified platforms and CRUD applications using MongoDB, Express.js, React.js and Node.js.',
      'Implemented authentication, data management, search, filtering and responsive interfaces.',
      'Designed and integrated RESTful APIs, server-side logic and MongoDB operations with Mongoose.',
      'Practiced backend architecture, debugging, independent development and version control with Git and GitHub.'
    ] }
];
export default function Experience() {
  return <section id="experience" className="section"><div className="shell">
    <div className="section-heading"><p className="eyebrow">02 / Career</p><h2>Work experience</h2><p>Hands-on development across modern web applications and backend systems.</p></div>
    <div className="timeline">{roles.map(r => <article className="role-card" key={r.company}>
      <div className="role-meta"><span>{r.date}</span><span>{r.location}</span></div>
      <div><p className="company">{r.company}</p><h3>{r.title}</h3><ul>{r.points.map(p => <li key={p}>{p}</li>)}</ul></div>
    </article>)}</div>
  </div></section>;
}
