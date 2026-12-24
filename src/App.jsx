import React, { useState } from "react";
import {
  ArrowUpRight, Github, Linkedin, Mail, MapPin, Download, Menu, X,
  Cloud, Terminal, Container, Workflow, ShieldCheck, GraduationCap,
  BriefcaseBusiness, Code2, ExternalLink, Server, Activity
} from "lucide-react";

const profile = {
  name: "Nithees Kumar Mathavan",
  title: "Cloud & DevOps Engineer",
  location: "Chennai, Tamil Nadu, India",
  email: "nitheeshsvg28@gmail.com",
  phone: "+91 6382780677",
  linkedin: "https://www.linkedin.com/in/nithees-kumar-891b62214/",
  github: "https://github.com/Nithees28",
};

const skills = [
  { title: "Cloud platforms", icon: Cloud, items: ["AWS", "Google Cloud Platform (GCP)", "Microsoft Azure"] },
  { title: "AWS services", icon: Server, items: ["EC2", "VPC", "S3", "RDS", "EKS", "CloudWatch", "IAM", "Route 53"] },
  { title: "DevOps & automation", icon: Workflow, items: ["Jenkins", "GitHub Actions", "Git", "Terraform", "CI/CD"] },
  { title: "Containers", icon: Container, items: ["Docker", "Kubernetes"] },
  { title: "Monitoring & API testing", icon: Activity, items: ["Grafana", "Swagger", "Postman"] },
  { title: "Systems, hosting & security", icon: ShieldCheck, items: ["Linux / Ubuntu", "Nginx", "Vercel", "Hostinger", "Cybersecurity"] },
  { title: "Networking fundamentals & protocols", icon: Terminal, items: ["LAN", "WAN", "Switching", "TCP/IP", "OSI model", "IPv4", "IPv6", "Subnetting", "CIDR", "OSPF", "NAT", "DNS", "HTTPS", "SSH", "SNMP"] },
];

const experience = [
  {
    date: "Nov 2026 — Present",
    role: "DevOps Engineer",
    company: "Luxmor AI",
    location: "Chennai, Tamil Nadu",
    description: "Working across two projects, supporting cloud infrastructure, containerisation, deployment workflows, API testing and application hosting.",
    tags: ["AWS", "Microsoft Azure", "Google Cloud (GCP)", "Terraform", "Docker", "Kubernetes", "Jenkins", "GitHub Actions", "Grafana", "Swagger", "Postman", "Nginx"]
  },
  {
    date: "Dec 2025 — Oct 2026",
    role: "AWS DevOps Intern",
    company: "Snap Solution",
    location: "Coimbatore, Tamil Nadu",
    description: "Gained practical experience with AWS infrastructure, container technologies, CI/CD tools and monitoring as part of an AWS DevOps internship.",
    tags: ["EC2", "VPC", "S3", "RDS", "EKS", "CloudWatch", "Docker", "Kubernetes", "Jenkins", "GitHub Actions", "Grafana"]
  },
  {
    date: "Nov 2024 — Nov 2025",
    role: "Network Security & Cybersecurity Engineer",
    company: "Global Technology Company",
    location: "Kuwait",
    description: "Supported the KOC LAN and security integration environment in Kuwait, including NMS workstation setup, network switch configuration, firewall configuration and NVR configuration. Worked with enterprise LAN/WAN connectivity, network troubleshooting and security systems.",
    tags: ["NMS Workstation", "Switch Configuration", "Firewall Configuration", "NVR Configuration", "LAN", "WAN", "TCP/IP", "OSI Model", "IPv4", "IPv6", "Subnetting", "CIDR", "OSPF", "NAT", "DNS", "HTTPS", "SSH", "SNMP", "CCTV", "PIDS", "VOIP", "Access Control", "Linux", "K7 Security", "AWS CloudWatch", "Amazon S3"]
  }
];

const education = [
  {
    date: "2019 — 2023",
    title: "Bachelor of Engineering — Computer Science and Engineering",
    place: "Velammal College of Engineering, Madurai",
    detail: "Graduated with First Class."
  },
  {
    date: "After graduation",
    title: "Networking Training & CCNA",
    place: "Networking training",
    detail: "Completed networking training and Cisco CCNA 200-301 certification."
  },
  {
    date: "2024",
    title: "Cybersecurity Training",
    place: "K7 Computing, Chennai",
    detail: "Training topics included malware analysis, threat analysis, Governance, Risk and Compliance (GRC), Linux and VMware."
  },
  {
    date: "Training & certification",
    title: "Data Center Integration",
    place: "Belden, Germany",
    detail: "Data Center Integration Training Program & Certification."
  }
];

const projects = [
  {
    name: "KOC LAN & Security Integration",
    type: "Professional project",
    company: "Global Technology Company | Kuwait",
    description: "Supported LAN and integrated security infrastructure for a Kuwait Oil Company (KOC) environment. Work included configuring an NMS workstation, network switches, firewall settings and NVR systems, along with network connectivity and troubleshooting.",
    stack: ["NMS Workstation", "Switch Configuration", "Firewall Configuration", "NVR", "LAN", "WAN", "TCP/IP", "IPv4 / IPv6", "OSPF", "NAT", "DNS", "SSH", "SNMP"],
    note: "Do not publish confidential network diagrams, IP addresses, firewall rules or customer information."
  },
  {
    name: "Cybersecurity — Malware Analysis Lab",
    type: "Cybersecurity project",
    company: "K7 Computing training | Lab environment",
    description: "Practised malware-analysis workflows in an isolated virtual lab using Kali Linux and VMware. Used FakeNet-NG to observe and simulate network interactions and Process Monitor (Procmon) to inspect process and system activity during analysis.",
    stack: ["Kali Linux", "VMware", "FakeNet-NG", "Process Monitor (Procmon)", "Malware Analysis", "Threat Analysis"],
    note: "Keep malware samples and experiments isolated in a controlled virtual machine. Add other tool names only after confirming the exact tools you used."
  },
  {
    name: "CitySpace",
    type: "Full-stack deployment project",
    company: "Project experience",
    description: "Worked on application deployment and integration involving a React frontend, Java Spring Boot backend and MySQL-compatible cloud database. The frontend was deployed on Vercel, the backend on Render and the database on TiDB; integration was tested after deployment.",
    stack: ["React", "Spring Boot", "MySQL", "Vercel", "Render", "TiDB", "Swagger", "Postman"],
    note: "Add your exact contribution, repository URL and live URL. Do not publish employer-confidential code or credentials."
  },
  {
    name: "NexusApp",
    type: "Full-stack project",
    company: "Project experience",
    description: "A full-stack application built with a React frontend and Django REST backend, integrated with MongoDB Atlas and deployed to cloud hosting.",
    stack: ["React", "Vite", "Django REST Framework", "MongoDB Atlas", "Vercel"],
    note: "Add your exact contribution, repository URL and live URL before publishing."
  },
  {
    name: "Personal DevOps Portfolio",
    type: "Personal project",
    company: "Personal",
    description: "A professional portfolio designed to document cloud and DevOps experience, technical skills and projects. Planned implementation includes a Docker-based build and CI/CD workflow, with infrastructure automation explored using Jenkins, Terraform and Kubernetes.",
    stack: ["React", "Vite", "Docker", "Jenkins", "Terraform", "Kubernetes", "AWS"],
    note: "The AWS CI/CD infrastructure is planned work. Update this description after the pipeline is implemented and tested."
  }
];

function SectionHeading({ eyebrow, title, text }) {
  return <div className="section-heading"><span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{text && <p>{text}</p>}</div>;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const nav = ["About", "Experience", "Skills", "Education", "Projects", "Contact"];
  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell">
      <header className="topbar">
        <a className="brand" href="#home" onClick={closeMenu}><span className="brand-mark">N</span><span>nithees<span className="brand-dot">.</span></span></a>
        <button className="menu-toggle" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          {nav.map(item => <a key={item} href={`#${item.toLowerCase()}`} onClick={closeMenu}>{item}</a>)}
          <a className="nav-cta" href="#contact" onClick={closeMenu}>Let's connect <ArrowUpRight size={15}/></a>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="availability"><span className="pulse"></span> Cloud & DevOps Engineer</div>
            <p className="hero-kicker">HELLO, I'M</p>
            <h1>Nithees Kumar<br/><span>Mathavan.</span></h1>
            <p className="hero-description">I work across cloud infrastructure, automation, containerisation and deployment workflows — building reliable ways to ship and operate applications.</p>
            <div className="hero-meta"><span><MapPin size={16}/>{profile.location}</span><span><Terminal size={16}/>Cloud · DevOps</span></div>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17}/></a>
              <a className="button button-secondary" href="#contact">Get in touch <Mail size={17}/></a>
            </div>
            <div className="social-links">
              <a href={profile.github} target="_blank" rel="noreferrer"><Github size={18}/> GitHub</a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={18}/> LinkedIn</a>
            </div>
          </div>
          <div className="hero-visual">
            <div className="visual-glow"></div>
            <div className="photo-frame">
              <img src="/profile.webp" alt="Portrait of Nithees Kumar Mathavan" onError={(e) => { e.currentTarget.style.display = "none"; }} />
              <div className="photo-fallback">NK</div>
            </div>
            <div className="floating-card card-cloud"><Cloud size={18}/><span><b>AWS Cloud</b><small>Infrastructure</small></span></div>
            <div className="floating-card card-devops"><Workflow size={18}/><span><b>DevOps</b><small>Automation</small></span></div>
            <div className="visual-caption"><span className="caption-line"></span><span>LEARN · BUILD · AUTOMATE</span></div>
          </div>
          <a className="scroll-cue" href="#about">SCROLL TO EXPLORE <span>↓</span></a>
        </section>

        <section className="section-wrap section-block" id="about">
          <SectionHeading eyebrow="01 / ABOUT" title="A little about me" text="My journey across computer science, networking, cybersecurity and cloud-focused DevOps."/>
          <div className="about-grid">
            <div className="about-main">
              <p className="lead">I’m <strong>Nithees Kumar Mathavan</strong>, a DevOps Engineer with a foundation in Computer Science and hands-on experience spanning network security, cybersecurity and AWS cloud environments.</p>
              <p>My professional journey has taken me from enterprise network and security infrastructure to AWS DevOps training and my current DevOps role. I’m interested in improving application delivery through automation, container technologies, infrastructure as code and cloud platforms.</p>
              <p>This portfolio documents my learning, professional experience and projects. I’ll continue updating it as I build and deploy more solutions.</p>
            </div>
            <div className="about-stats">
              <div className="stat-card"><span className="stat-number">01</span><span className="stat-label">Cloud & DevOps focus</span></div>
              <div className="stat-card"><span className="stat-number">02</span><span className="stat-label">Networking & security background</span></div>
              <div className="stat-card"><span className="stat-number">03</span><span className="stat-label">Continuous learning mindset</span></div>
            </div>
          </div>
        </section>

        <section className="section-wrap section-block" id="experience">
          <SectionHeading eyebrow="02 / EXPERIENCE" title="Where I've worked" text="A timeline of my professional experience and practical learning."/>
          <div className="timeline">
            {experience.map((item, i) => <article className="timeline-item" key={item.company}>
              <div className="timeline-marker"><span>{String(i + 1).padStart(2, "0")}</span></div>
              <div className="timeline-card">
                <div className="timeline-top"><span className="date-label">{item.date}</span><span className="location-label"><MapPin size={13}/>{item.location}</span></div>
                <h3>{item.role}</h3><h4>{item.company}</h4><p>{item.description}</p>
                <div className="tag-list">{item.tags.map(tag => <span className="tag" key={tag}>{tag}</span>)}</div>
              </div>
            </article>)}
          </div>
        </section>

        <section className="section-wrap section-block" id="skills">
          <SectionHeading eyebrow="03 / TOOLKIT" title="Tools I work with" text="A growing toolkit across cloud platforms, automation, containers, monitoring and infrastructure."/>
          <div className="skills-grid">
            {skills.map(({title, icon: Icon, items}) => <article className="skill-card" key={title}>
              <div className="skill-icon"><Icon size={21}/></div><h3>{title}</h3>
              <div className="tag-list">{items.map(item => <span className="tag" key={item}>{item}</span>)}</div>
            </article>)}
          </div>
        </section>

        <section className="section-wrap section-block" id="education">
          <SectionHeading eyebrow="04 / LEARNING" title="Education & certifications" text="The academic and professional training that shaped my technical foundation."/>
          <div className="education-grid">
            {education.map(item => <article className="education-card" key={item.title}>
              <span className="date-label">{item.date}</span><div className="education-icon"><GraduationCap size={21}/></div>
              <h3>{item.title}</h3><h4>{item.place}</h4><p>{item.detail}</p>
            </article>)}
            <article className="education-card certification-card">
              <span className="date-label">Certification</span><div className="education-icon"><ShieldCheck size={21}/></div>
              <h3>Cisco Certified Network Associate</h3><h4>CCNA 200-301</h4><p>Networking certification covering core networking knowledge.</p>
            </article>
          </div>
        </section>

        <section className="section-wrap section-block" id="projects">
          <SectionHeading eyebrow="05 / SELECTED WORK" title="Projects & deployments" text="A selection of application and infrastructure work. Project ownership and company attribution should be confirmed before publication."/>
          <div className="projects-grid">
            {projects.map((project, i) => <article className="project-card" key={project.name}>
              <div className="project-top"><span className="project-index">0{i + 1}</span><span className="project-type">{project.type}</span><Code2 size={20}/></div>
              <h3>{project.name}</h3><div className="project-company"><BriefcaseBusiness size={14}/>{project.company}</div>
              <p>{project.description}</p><div className="tag-list">{project.stack.map(tag => <span className="tag" key={tag}>{tag}</span>)}</div>
              <p className="project-note">{project.note}</p>
              <span className="project-link-placeholder">Repository / live demo link to be added <ExternalLink size={14}/></span>
            </article>)}
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="section-wrap contact-inner">
            <SectionHeading eyebrow="06 / CONTACT" title="Let's build something." text="Have a project, opportunity or technical conversation in mind? Feel free to reach out."/>
            <div className="contact-row">
              <a className="contact-email" href={`mailto:${profile.email}`}><Mail size={20}/>{profile.email}<ArrowUpRight size={18}/></a>
              <a className="contact-email" href={`tel:${profile.phone.replace(/\s/g, "")}`}><span>☎</span>{profile.phone}<ArrowUpRight size={18}/></a>
              <div className="contact-links">
                <a href={profile.github} target="_blank" rel="noreferrer"><Github size={18}/> GitHub</a>
                <a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={18}/> LinkedIn</a>
              </div>
            </div>
            <p className="contact-location"><MapPin size={15}/>{profile.location}</p>
          </div>
        </section>
      </main>

      <footer className="footer section-wrap">
        <a className="brand" href="#home"><span className="brand-mark">N</span><span>nithees<span className="brand-dot">.</span></span></a>
        <p>Designed and built by Nithees Kumar Mathavan · {new Date().getFullYear()}</p>
        <a href="#home" className="back-top">Back to top ↑</a>
      </footer>
    </div>
  );
}

export default App;