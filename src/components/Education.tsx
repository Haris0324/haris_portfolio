const education = [
  ['2023 – 2027', 'BS Computer Science', 'COMSATS University Islamabad · 7th Semester', 'CGPA 3.80'],
  ['2022', 'Intermediate (Pre-Engineering)', 'Punjab College, Multan', ''],
  ['2020', 'Matriculation', 'Nishat School for Boys, Multan', '']
];
export default function Education() {
  return <section id="education" className="section"><div className="shell">
    <div className="section-heading"><p className="eyebrow">04 / Background</p><h2>Education</h2></div>
    <div className="education-grid">{education.map(([year, degree, school, grade]) => <article className="info-card" key={degree}>
      <p className="eyebrow">{year}</p><h3>{degree}</h3><p>{school}</p>{grade && <span className="grade">{grade}</span>}
    </article>)}</div>
    <div className="interests"><div><h3>Interests</h3><p>Cricket, travelling, automobiles, exploring different cuisines, emerging AI technologies, smartphones and consumer electronics.</p></div><div><h3>Activities</h3><p>Technical presentations and project demonstrations, cross-functional teamwork, independent technical learning and university projects.</p></div></div>
  </div></section>;
}
