import { useEffect } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Code2,
  Database,
  Cloud,
  Smartphone,
  Mail,
  Phone,
  MapPin,
  Sparkles,
  ShieldCheck,
  Layers,
  Workflow,
  Quote,
} from "lucide-react";
import Navbar from "./components/Navbar.jsx";
import SectionTitle from "./components/SectionTitle.jsx";
import ContactForm from "./components/ContactForm.jsx";
import { services, projects, industries, steps } from "./data/content.js";

const reveal = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.2, 0.7, 0.2, 1] },
  },
};
function Reveal({ children, className = "" }) {
  return (
    <motion.div
      className={className}
      variants={reveal}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.12 }}
    >
      {children}
    </motion.div>
  );
}
function App() {
  useEffect(() => {
    const onScroll = () =>
      document.body.classList.toggle("has-scrolled", window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <>
      <Navbar />
      <main>
        <section className="hero" id="home">
          <div className="hero-orbit" />
          <div className="container hero-grid">
            <Reveal className="hero-copy">
              <span className="eyebrow">
                Enterprise product development studio
              </span>
              <span className="company-established">
                <span className="established-dot" />
                Registered in 2025
              </span>
              <h1>
                We turn bold ideas into <em>powerful digital products.</em>
              </h1>
              <p>
                A software engineering and product design studio building custom
                web apps, mobile solutions and scalable SaaS platforms that help
                businesses move forward.
              </p>
              <div className="hero-actions">
                <a className="btn btn-primary" href="#contact">
                  Start your project <ArrowUpRight size={17} />
                </a>
                <a className="btn btn-outline-light" href="#work">
                  Explore our work <ArrowRight size={17} />
                </a>
              </div>
              <div className="hero-proof">
                <span className="proof-dots">
                  <i />
                  <i />
                  <i />
                </span>
                Thoughtful engineering. Measurable impact.
              </div>
            </Reveal>
            <motion.div
              className="hero-dashboard"
              initial={{ opacity: 0, scale: 0.94, y: 25 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="dash-top">
                <span>
                  <i className="live-dot" /> Product engineering overview
                </span>
                <small>GEN / 01</small>
              </div>
              <h3>Built for what's next.</h3>
              <div className="metric-grid">
                {[
                  ["90+", "Projects delivered"],
                  ["20+", "Businesses served"],
                  ["95%", "Client satisfaction"],
                ].map(([n, t]) => (
                  <div className="metric" key={t}>
                    <small>{t}</small>
                    <strong>{n}</strong>
                    <span>✦ Growing together</span>
                  </div>
                ))}
              </div>
              <div className="sparkline">
                <svg viewBox="0 0 500 130" preserveAspectRatio="none">
                  <path
                    d="M0 105 C55 105 70 75 115 85 S175 95 220 55 S285 78 330 42 S390 55 435 20 S475 30 500 8"
                    fill="none"
                    stroke="#82d9e5"
                    strokeWidth="3"
                  />
                  <path
                    d="M0 105 C55 105 70 75 115 85 S175 95 220 55 S285 78 330 42 S390 55 435 20 S475 30 500 8 L500 130 L0 130Z"
                    fill="rgba(105,205,224,.14)"
                  />
                </svg>
              </div>
              <div className="float-note">
                <Sparkles size={16} /> Ideas <b>→</b> Impact
              </div>
            </motion.div>
          </div>
        </section>
        <div className="tech-strip">
          <div className="container tech-row">
            <span>TECHNOLOGY & EXPERTISE</span>
            {[
              "React",
              "Next.js",
              "Node.js",
              "PostgreSQL",
              "AWS",
              "Docker",
              "TypeScript",
            ].map((x) => (
              <b key={x}>{x}</b>
            ))}
          </div>
        </div>
        <section className="stats">
          <div className="container stats-grid">
            {[
              ["90+", "Projects delivered"],
              ["20+", "Businesses served"],
              ["95%", "Client satisfaction"],
            ].map(([n, t]) => (
              <Reveal key={t}>
                <div className="stat">
                  <strong>{n}</strong>
                  <span>{t}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </section>
        <section className="section" id="services">
          <div className="container">
            <SectionTitle
              eyebrow="What we do"
              title="Technology solutions, thoughtfully engineered."
              description="From the first product concept to a secure, scalable launch, we bring design and engineering together to solve meaningful business challenges."
            />
            <div className="service-grid">
              {services.map((s, i) => (
                <Reveal key={s.title}>
                  <article className="service-card">
                    <div className="service-icon">{s.icon}</div>
                    <h3>{s.title}</h3>
                    <p>{s.text}</p>
                    <a href="#contact">
                      Discuss your project <ArrowUpRight size={15} />
                    </a>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
        <section className="section saas">
          <div className="container saas-grid">
            <Reveal>
              <span className="eyebrow">Tailored SaaS engineering</span>
              <h2>From MVP to a platform ready to scale.</h2>
              <p>
                Build a product foundation that can evolve with your business.
                We engineer secure, maintainable SaaS experiences with the
                architecture and operational tools modern teams need.
              </p>
              <div className="check-grid">
                {[
                  "MVP development",
                  "Multi-tenant architecture",
                  "Admin dashboards",
                  "API development",
                  "Cloud deployment",
                  "Subscription billing",
                ].map((x) => (
                  <span key={x}>
                    <Check size={16} />
                    {x}
                  </span>
                ))}
              </div>
            </Reveal>
            <Reveal>
              <div className="saas-visual">
                <div className="visual-head">
                  <b>Platform performance</b>
                  <span>● Systems overview</span>
                </div>
                <div className="bar-chart">
                  {[36, 52, 45, 70, 61, 85, 76, 96, 82, 100].map((v, i) => (
                    <i key={i} style={{ height: `${v}%` }} />
                  ))}
                </div>
                <div className="visual-foot">
                  <div>
                    <small>Architecture</small>
                    <b>Scalable</b>
                  </div>
                  <div>
                    <small>Experience</small>
                    <b>Intuitive</b>
                  </div>
                  <div>
                    <small>Delivery</small>
                    <b>Reliable</b>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
        <section className="section" id="work">
          <div className="container">
            <SectionTitle
              eyebrow="Featured case studies"
              title="Real-world challenges. Purpose-built solutions."
              description="A snapshot of the product engineering stories featured in the GenMatrixo portfolio."
            />
            <div className="project-grid">
              {projects.map((p) => (
                <Reveal key={p.name}>
                  <article className="project-card">
                    <div className={`project-cover ${p.tone}`}>
                      <span>{p.name.split(" ")[0]}</span>
                      <small>GENMATRIXO / CASE STUDY</small>
                    </div>
                    <div className="project-content">
                      <span className="project-tag">{p.tag}</span>
                      <h3>{p.name}</h3>
                      <p>{p.text}</p>
                      <div className="impact">{p.impact}</div>
                      <div className="tags">
                        {p.tech.map((t) => (
                          <span key={t}>{t}</span>
                        ))}
                      </div>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
        <section className="section dark-section" id="industries">
          <div className="container">
            <SectionTitle
              light
              eyebrow="Industry expertise"
              title="Software shaped around your industry."
              description="We design digital systems around the people, workflows and operational realities of each business."
            />
            <div className="industry-grid">
              {industries.map(([ic, n, t]) => (
                <Reveal key={n}>
                  <article className="industry-card">
                    <span>{ic}</span>
                    <h3>{n}</h3>
                    <p>{t}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
        <section className="section" id="process">
          <div className="container">
            <SectionTitle
              eyebrow="How we work"
              title="A clear path from discovery to delivery."
              description="A structured development lifecycle keeps decisions transparent and teams aligned at every stage."
            />
            <div className="process-grid">
              {steps.map(([n, t, d]) => (
                <Reveal key={n}>
                  <article className="process-step">
                    <strong>{n}</strong>
                    <h3>{t}</h3>
                    <p>{d}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
        <section className="section stack-section">
          <div className="container">
            <SectionTitle
              eyebrow="Our capabilities"
              title="The right tools for dependable digital products."
              description="We work across modern front-end, back-end, database and cloud technologies."
            />
            <div className="stack-grid">
              {[
                [
                  Code2,
                  "Frontend",
                  "React · Next.js · TypeScript · Tailwind CSS",
                ],
                [Workflow, "Backend", "Node.js · NestJS · Express · REST APIs"],
                [Database, "Database", "PostgreSQL · MongoDB · Redis"],
                [
                  Cloud,
                  "Cloud & DevOps",
                  "AWS · Docker · CI/CD · Cloud deployment",
                ],
              ].map(([Icon, t, d]) => (
                <Reveal key={t}>
                  <article className="stack-card">
                    <Icon />
                    <h3>{t}</h3>
                    <p>{d}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
        <section className="section milestone-section" id="milestone">
          <div className="container">
            <div className="milestone-shell">
              <div className="milestone-heading">
                <div>
                  <span className="eyebrow">A milestone achieved</span>
                  <h2>Technology in service of humanity.</h2>
                  <p>
                    GenMatrixo is proud to have contributed to the digital
                    journey of the Dr. B. R. Ambedkar Blood Foundation — helping
                    bring donor engagement, registration and coordination into a
                    connected online experience.
                  </p>
                </div>
                <div className="milestone-date">
                  <strong>14.04.2026</strong>
                  <span>
                    Official website launch date featured in the newspaper
                  </span>
                </div>
              </div>
              <div className="milestone-media">
                <img
                  className="milestone-poster"
                  src="/milestone-genmatrixo.webp"
                  alt="GenMatrixo milestone achievement poster"
                />
                <div className="milestone-side">
                  <img
                    src="/brabf-newspaper.webp"
                    alt="Newspaper feature on Dr. B. R. Ambedkar Blood Foundation"
                  />
                  <div className="milestone-caption">
                    <h3>Digital enablement for a social mission</h3>
                    <p>
                      Online donor registration, donor data management,
                      emergency blood requirement coordination, upcoming camp
                      information and digital communication of social
                      initiatives.
                    </p>
                  </div>
                </div>
              </div>
              <p className="milestone-quote">
                “A meaningful milestone — using technology to strengthen
                community service.”
              </p>
            </div>
          </div>
        </section>
        <section className="section testimonials">
          <div className="container">
            <SectionTitle
              eyebrow="Client feedback"
              title="Built on collaboration and trust."
              description="Testimonials currently featured on the GenMatrixo website."
            />
            <div className="testimonial-grid">
              <Reveal>
                <article className="quote-card">
                  <Quote />
                  <p>
                    Working with GenMatrixo was an excellent experience. They
                    perfectly captured our product specs and delivered
                    high-performance SaaS portals with remarkable speed,
                    engineering discipline and precision.
                  </p>
                  <b>Sudhanshu Shekhar</b>
                  <small>Engineering Lead · Ghaziabad, UP</small>
                </article>
              </Reveal>
              <Reveal>
                <article className="quote-card">
                  <Quote />
                  <p>
                    We wanted a refined and scalable digital architecture for
                    our systems, and the team delivered exactly that. Modern
                    database integration, secure transaction layers and
                    compliance-ready standards.
                  </p>
                  <b>Vikram Shankhala</b>
                  <small>Operations Director · Jaipur, Rajasthan</small>
                </article>
              </Reveal>
            </div>
          </div>
        </section>
        <section className="section faq-section">
          <div className="container faq-layout">
            <div>
              <span className="eyebrow">FAQ</span>
              <h2>
                Good questions.
                <br />
                Clear answers.
              </h2>
              <p>Helpful details before starting your next software project.</p>
            </div>
            <div className="faq-list">
              {[
                [
                  "What services does GenMatrixo offer?",
                  "Web and mobile development, SaaS platforms, custom software, UI/UX design, technology consulting and digital marketing.",
                ],
                [
                  "How long does a typical project take?",
                  "Timelines depend on scope. The existing portfolio indicates a standard web MVP or custom SaaS portal may take around 6–12 weeks.",
                ],
                [
                  "Do you provide post-launch support?",
                  "Yes. Ongoing maintenance, security updates, cloud-cost optimization, database maintenance and feature releases can be discussed.",
                ],
                [
                  "Do you work with startups and established businesses?",
                  "Yes. The portfolio describes work spanning early-stage MVPs through enterprise-scale digital systems.",
                ],
              ].map(([q, a]) => (
                <details key={q}>
                  <summary>{q}</summary>
                  <p>{a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
        <section className="section contact-section" id="contact">
          <div className="container contact-layout">
            <div className="contact-intro">
              <span className="eyebrow">Let's build something meaningful</span>
              <h2>
                Have an idea?
                <br />
                Let's bring it to life.
              </h2>
              <p>
                Tell us what you're working on. Let's explore the right
                technology, product direction and roadmap for your next step.
              </p>
              <div className="contact-info">
                <span>
                  <Mail /> info.genmatrixo@gmail.com
                </span>
                <span>
                  <Phone /> +91 88245 84530
                </span>
                <span>
                  <MapPin /> Jaipur, India
                </span>
              </div>
              <a
                className="direct-email"
                href="mailto:info.genmatrixo@gmail.com"
              >
                Or email us directly <ArrowUpRight size={16} />
              </a>
            </div>
            <Reveal>
              <div className="form-panel">
                <h3>Tell us about your project</h3>
                <p>We'll be in touch to discuss the next steps.</p>
                <ContactForm />
              </div>
            </Reveal>
          </div>
        </section>
      </main>
      <footer>
        <div className="container footer-main">
          <div>
            <a className="brand footer-brand" href="#home">
              <span className="brand-mark">G</span>
              <span>
                Gen<span className="brand-blue">matrixo</span>
              </span>
            </a>
            <p>
              Engineering high-performance web apps, mobile solutions and custom
              SaaS platforms built to scale.
            </p>
            <p className="company-registration">
              <span>Registered in 2025</span>
              <span>Jaipur, India</span>
            </p>
          </div>
          <div>
            <b>Explore</b>
            <a href="#services">Services</a>
            <a href="#work">Projects</a>
            <a href="#industries">Industries</a>
            <a href="#milestone">Milestone</a>
          </div>
          <div>
            <b>Get in touch</b>
            <a href="mailto:info.genmatrixo@gmail.com">
              info.genmatrixo@gmail.com
            </a>
            <a href="tel:+918824584530">+91 88245 84530</a>
          </div>
        </div>
        <div className="container copyright">
          <span>
            © {new Date().getFullYear()} GenMatrixo. All rights reserved.
          </span>
          <span>Designed with clarity. Built with purpose.</span>
        </div>
      </footer>
    </>
  );
}
export default App;
