"use client";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

const projects = [
  {
    title: "EAVI — School Management System",
    description:
      "A comprehensive school management platform handling admissions, fee payments, exam management (KNEC, CDACC, JP), lecturer dashboards, and student profiles. Built with Next.js, Supabase, and Tailwind CSS.",
    tags: ["Next.js", "Supabase", "Tailwind", "TypeScript"],
    link: "https://eavi.shop",
    highlight: true,
  },
  {
    title: "Super Admin Panel",
    description:
      "Centralized administration dashboard for managing multi-campus operations, user roles, system configurations, and real-time analytics across the EAVI platform.",
    tags: ["Next.js", "Supabase", "Recharts", "RBAC"],
    link: null,
    highlight: false,
  },
  {
    title: "Wowfly — PDF Converter",
    description:
      "A document-to-PDF conversion service supporting Word docs, images, text/HTML. Built with FastAPI, LibreOffice, and Docker. Part of the Wowfly brand.",
    tags: ["Python", "FastAPI", "Docker", "LibreOffice"],
    link: "https://github.com/braxton0054/wowfly-pdf-converter",
    highlight: false,
  },
  {
    title: "Krish — AI Agent Infrastructure",
    description:
      "A persistent AI agent system with long-term memory (pgvector/Supabase), multi-channel delivery (WhatsApp, Telegram), skills/plugin architecture, cron-based scheduling, and sub-agent orchestration. Built on OpenClaw.",
    tags: ["AI", "Supabase", "WhatsApp", "Telegram", "OpenClaw"],
    link: null,
    highlight: false,
  },
];

const skills = [
  "Next.js",
  "React",
  "TypeScript",
  "Tailwind CSS",
  "Supabase",
  "PostgreSQL",
  "Node.js",
  "Python",
  "Caddy",
  "Docker",
  "Linux",
  "Git",
  "OpenClaw",
  "AI/ML APIs",
  "n8n",
  "REST APIs",
];

const stats = [
  { label: "Years Experience", value: "3+" },
  { label: "Projects Built", value: "10+" },
  { label: "Technologies", value: "20+" },
  { label: "GitHub Repos", value: "15+" },
];

export default function Home() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [waVisible, setWaVisible] = useState(false);
  const [dark, setDark] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // Read theme preference from localStorage
    const savedTheme = localStorage.getItem("theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const shouldBeDark = savedTheme === "dark" || (!savedTheme && prefersDark);
    setDark(shouldBeDark);
    if (shouldBeDark) {
      document.documentElement.classList.add("dark");
    }
    setMounted(true);

    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      const sections = ["home", "projects", "about", "contact"];
      for (const section of sections.reverse()) {
        const el = document.getElementById(section);
        if (el && el.getBoundingClientRect().top <= 200) {
          setActiveSection(section);
          break;
        }
      }
    };
    window.addEventListener("scroll", handleScroll);

    // Show WhatsApp after 3s
    const timer = setTimeout(() => setWaVisible(true), 3000);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      clearTimeout(timer);
    };
  }, []);

  const toggleTheme = () => {
    const newDark = !dark;
    setDark(newDark);
    if (newDark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    localStorage.setItem("theme", newDark ? "dark" : "light");
  };

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  if (!mounted) return null;

  return (
    <div className={cn("min-h-screen", dark ? "dark" : "")}>
      {/* ─── WhatsApp Floating Button ─── */}
      {waVisible && (
        <a
          href="https://wa.me/254718200559"
          target="_blank"
          rel="noopener noreferrer"
          className="whatsapp-float"
          aria-label="Contact via WhatsApp"
        >
          <svg viewBox="0 0 24 24">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
          </svg>
        </a>
      )}

      {/* ─── Navigation ─── */}
      <nav
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          scrolled
            ? "bg-[var(--bg)]/90 backdrop-blur-lg border-b border-[var(--border)] py-3"
            : "bg-transparent py-5"
        )}
      >
        <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
          <button
            onClick={() => scrollTo("home")}
            className="text-xl font-bold tracking-tight"
          >
            <span className="text-[var(--primary)]">&lt;</span>
            <span className="text-[var(--text)]">Braxton</span>
            <span className="text-[var(--primary)]">/&gt;</span>
          </button>

          <div className="hidden md:flex items-center gap-8">
            {[
              { id: "home", label: "Home" },
              { id: "projects", label: "Projects" },
              { id: "about", label: "About" },
              { id: "contact", label: "Contact" },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className={cn(
                  "text-sm font-medium transition-all duration-200",
                  activeSection === item.id
                    ? "text-[var(--primary)]"
                    : "text-[var(--text-muted)] hover:text-[var(--text)]"
                )}
              >
                {item.label}
              </button>
            ))}

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="theme-toggle"
              aria-label="Toggle theme"
            >
              {dark ? "☀️" : "🌙"}
            </button>

            {/* Mobile Theme Toggle */}
            <a
              href="mailto:braxtonkipchumba7@gmail.com"
              className="clay-btn px-5 py-2.5 text-sm"
            >
              Hire Me
            </a>
          </div>

          {/* Mobile Nav */}
          <div className="flex md:hidden items-center gap-3">
            <button
              onClick={toggleTheme}
              className="theme-toggle"
              aria-label="Toggle theme"
            >
              {dark ? "☀️" : "🌙"}
            </button>
          </div>
        </div>
      </nav>

      {/* ─── Hero Section ─── */}
      <section
        id="home"
        className="min-h-screen flex items-center relative overflow-hidden pt-20"
      >
        {/* Blobs */}
        <div className="blob blob-1" style={{background: dark ? 'radial-gradient(circle, rgba(239,68,68,0.1), transparent 70%)' : 'radial-gradient(circle, rgba(220,38,38,0.06), transparent 70%)'}} />
        <div className="blob blob-2" style={{background: dark ? 'radial-gradient(circle, rgba(220,38,38,0.08), transparent 70%)' : 'radial-gradient(circle, rgba(239,68,68,0.04), transparent 70%)'}} />
        <div className="blob blob-3" style={{background: dark ? 'radial-gradient(circle, rgba(239,68,68,0.06), transparent 70%)' : 'radial-gradient(circle, rgba(220,38,38,0.03), transparent 70%)'}} />

        <div className="max-w-6xl mx-auto px-6 w-full relative z-10">
          <div className="max-w-3xl">
            <p className="text-[var(--primary)] font-mono text-sm mb-4 animate-fade-in-up">
              Hi, I'm
            </p>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-[1.1] mb-6 animate-fade-in-up stagger-1">
              Braxton{" "}
              <span className="gradient-text">Kipchumba</span>
            </h1>
            <p className="text-xl md:text-2xl text-[var(--text-secondary)] mb-3 animate-fade-in-up stagger-2">
              Developer &amp; Tech Entrepreneur
            </p>
            <p className="text-base md:text-lg text-[var(--text-muted)] max-w-xl leading-relaxed mb-8 animate-fade-in-up stagger-3">
              Building digital products for the East African market. Full-stack
              developer specializing in school management systems, AI-powered
              infrastructure, and scalable web applications.
            </p>
            <div className="flex flex-wrap gap-4 animate-fade-in-up stagger-4">
              <button
                onClick={() => scrollTo("projects")}
                className="clay-btn px-6 py-3"
              >
                View Projects
              </button>
              <a
                href="#contact"
                onClick={(e) => { e.preventDefault(); scrollTo("contact"); }}
                className="neu-btn px-6 py-3 inline-flex items-center justify-center"
              >
                Get in Touch
              </a>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-4 mt-8 animate-fade-in-up stagger-5">
              {[
                { href: "https://github.com/braxton0054", label: "GitHub", path: "M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" },
                { href: "https://www.linkedin.com/in/braxton-kipchumba", label: "LinkedIn", path: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" },
                { href: "mailto:braxtonkipchumba7@gmail.com", label: "Email", path: "", mail: true },
              ].map((item, i) => (
                <a
                  key={i}
                  href={item.href}
                  target={item.href.startsWith("http") ? "_blank" : undefined}
                  rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="w-10 h-10 rounded-lg neu-btn flex items-center justify-center"
                  aria-label={item.label}
                >
                  {item.mail ? (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  ) : (
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d={item.path} />
                    </svg>
                  )}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-float">
          <div className="w-6 h-10 border-2 border-[var(--border)] rounded-full flex justify-center">
            <div className="w-1.5 h-3 bg-[var(--primary)] rounded-full mt-2 animate-bounce" />
          </div>
        </div>
      </section>

      {/* ─── Stats Bar ─── */}
      <section className="py-12 -mt-16 relative z-10">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {stats.map((stat, i) => (
              <div key={i} className="neu-card p-6 text-center animate-fade-in-up" 
                style={{ animationDelay: `${0.1 * i}s`, opacity: 0 }}>
                <p className="text-3xl font-bold gradient-text mb-1">{stat.value}</p>
                <p className="text-xs text-[var(--text-muted)]">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Projects Section ─── */}
      <section id="projects" className="py-24 md:py-32">
        <div className="max-w-6xl mx-auto px-6">
          <div className="mb-16">
            <p className="text-[var(--primary)] font-mono text-sm mb-3">/ Projects</p>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight">
              What I've{" "}
              <span className="gradient-text">Built</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {projects.map((project, i) => (
              <div
                key={i}
                className="neu-card p-6 md:p-8"
              >
                <div className="flex items-start justify-between mb-4">
                  <h3 className="text-lg font-semibold text-[var(--text)]">
                    {project.title}
                  </h3>
                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[var(--primary)] hover:text-[var(--primary-light)] transition-colors shrink-0 ml-4"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                    </a>
                  )}
                </div>
                <p className="text-[var(--text-secondary)] text-sm leading-relaxed mb-5">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, j) => (
                    <span key={j} className="skill-pill text-xs font-medium px-2.5 py-1 rounded-md bg-[var(--primary)]/10 text-[var(--primary)]">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── About Section ─── */}
      <section id="about" className="py-24 md:py-32 bg-[var(--bg-elevated)]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="mb-16">
            <p className="text-[var(--primary)] font-mono text-sm mb-3">/ About</p>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight">
              Who I <span className="gradient-text">Am</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-start">
            <div>
              <p className="text-[var(--text-secondary)] leading-relaxed mb-6">
                I'm a full-stack developer based in Kenya with a BSc in Computer
                Science from the University of Eldoret. I build digital products
                that solve real problems for the East African market.
              </p>
              <p className="text-[var(--text-secondary)] leading-relaxed mb-6">
                My work spans school management systems, AI agent
                infrastructure, payment integrations (M-Pesa), and multi-channel
                communication platforms.
              </p>
              <p className="text-[var(--text-secondary)] leading-relaxed">
                Currently focused on scaling EAVI and building intelligent AI agents.
              </p>

              <div className="mt-8">
                <h4 className="text-[var(--text)] font-medium mb-4">Tech Stack</h4>
                <div className="flex flex-wrap gap-2">
                  {skills.map((skill, i) => (
                    <span key={i} className="skill-pill text-xs font-medium px-3 py-1.5 rounded-full border border-[var(--border)] text-[var(--text-secondary)] bg-[var(--bg-card)]">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <a
                href="mailto:braxtonkipchumba7@gmail.com?subject=Resume Request"
                className="inline-flex items-center gap-2 mt-6 clay-btn px-5 py-2.5 text-sm"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                Request Resume
              </a>
            </div>

            <div className="neu-card p-6 md:p-8">
              <h4 className="text-[var(--text)] font-medium mb-4">Quick Info</h4>
              <div className="space-y-4">
                {[
                  { label: "Location", value: "Kenya (EAT)" },
                  { label: "Education", value: "BSc CS, University of Eldoret" },
                  { label: "Primary Stack", value: "Next.js + Supabase" },
                  { label: "Focus", value: "EdTech, AI, Fintech" },
                  { label: "Email", value: "braxtonkipchumba7@gmail.com" },
                ].map((item, i) => (
                  <div key={i} className="flex items-center justify-between pb-3 border-b border-[var(--border)] last:border-0 last:pb-0">
                    <span className="text-[var(--text-muted)] text-sm">{item.label}</span>
                    <span className="text-[var(--text)] text-sm font-medium">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Contact Section ─── */}
      <section id="contact" className="py-24 md:py-32">
        <div className="max-w-6xl mx-auto px-6">
          <div className="mb-16">
            <p className="text-[var(--primary)] font-mono text-sm mb-3">/ Contact</p>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight">
              Let's <span className="gradient-text">Work Together</span>
            </h2>
            <p className="text-[var(--text-muted)] mt-4 max-w-md">
              Have a project in mind? Let's build something great.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-6">
              {[
                { icon: "envelope", label: "Email", value: "braxtonkipchumba7@gmail.com", href: "mailto:braxtonkipchumba7@gmail.com" },
                { icon: "phone", label: "Phone", value: "+254 718 200 559", href: "tel:+254718200559" },
                { icon: "whatsapp", label: "WhatsApp", value: "+254 718 200 559", href: "https://wa.me/254718200559" },
                { icon: "location", label: "Location", value: "Kenya (EAT, UTC+3)", href: null },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-[var(--primary)]/10 flex items-center justify-center shrink-0">
                    {item.icon === "envelope" ? (
                      <svg className="w-5 h-5 text-[var(--primary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    ) : item.icon === "phone" ? (
                      <svg className="w-5 h-5 text-[var(--primary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                    ) : item.icon === "whatsapp" ? (
                      <svg className="w-5 h-5 text-[var(--primary)]" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                      </svg>
                    ) : (
                      <svg className="w-5 h-5 text-[var(--primary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    )}
                  </div>
                  <div>
                    <p className="text-[var(--text-muted)] text-xs">{item.label}</p>
                    {item.href ? (
                      <a href={item.href} className="text-[var(--text)] text-sm font-medium hover:text-[var(--primary)] transition-colors">{item.value}</a>
                    ) : (
                      <p className="text-[var(--text)] text-sm font-medium">{item.value}</p>
                    )}
                  </div>
                </div>
              ))}

              {/* Testimonial/preview card */}
              <div className="neu-card p-6 mt-8">
                <p className="text-[var(--text-secondary)] text-sm italic leading-relaxed">
                  "Available for freelance projects, full-time opportunities, and collaborations in the East African region."
                </p>
              </div>
            </div>

            <div className="neu-card p-6 md:p-8">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  const form = e.target as HTMLFormElement;
                  const data = new FormData(form);
                  const name = data.get("name");
                  const email = data.get("email");
                  const message = data.get("message");
                  window.location.href = `mailto:braxtonkipchumba7@gmail.com?subject=Portfolio Inquiry from ${name}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`)}`;
                }}
              >
                <div className="space-y-4">
                  <input type="text" name="name" placeholder="Your Name" required className="neu-input" />
                  <input type="email" name="email" placeholder="Your Email" required className="neu-input" />
                  <textarea name="message" placeholder="Your Message" rows={4} required className="neu-input resize-none" />
                  <button type="submit" className="w-full clay-btn px-6 py-3 text-sm">Send Message</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Footer ─── */}
      <footer className="border-t border-[var(--border)] py-8">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <button onClick={() => scrollTo("home")} className="text-lg font-bold">
            <span className="text-[var(--primary)]">&lt;</span>
            <span className="text-[var(--text)]">Braxton</span>
            <span className="text-[var(--primary)]">/&gt;</span>
          </button>
          <p className="text-[var(--text-muted)] text-sm">
            © {new Date().getFullYear()} Braxton Kipchumba. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            {[
              { href: "https://github.com/braxton0054", path: "M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" },
              { href: "https://www.linkedin.com/in/braxton-kipchumba", path: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" },
              { href: "https://wa.me/254718200559", path: "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" },
              { href: "mailto:braxtonkipchumba7@gmail.com", path: "", mail: true },
            ].map((item, i) => (
              <a key={i} href={item.href} target={item.href.startsWith("http") ? "_blank" : undefined}
                rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="text-[var(--text-muted)] hover:text-[var(--primary)] transition-colors" aria-label={item.href.includes("github") ? "GitHub" : item.href.includes("linkedin") ? "LinkedIn" : item.href.includes("wa.me") ? "WhatsApp" : "Email"}>
                {item.mail ? (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                ) : (
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d={item.path} /></svg>
                )}
              </a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
