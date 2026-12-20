export default function Navbar() {
  return <header className="site-header"><nav className="nav shell" aria-label="Main navigation">
    <a className="brand" href="#home" aria-label="Haris Laeeq home"><span className="brand-mark">HL</span><span>Haris Laeeq</span></a>
    <div className="nav-links">
      <a href="#projects">Projects</a><a href="#experience">Experience</a><a href="#skills">Skills</a><a href="#education">Education</a>
    </div>
    <a className="nav-contact" href="#contact">Contact <span aria-hidden="true">↗</span></a>
  </nav></header>;
}
