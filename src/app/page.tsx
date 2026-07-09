"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "@studio-freight/lenis";
import {
  ArrowUp,
  ChevronRight,
  Download,
  ExternalLink,
  FileText,
  Mail,
  Menu,
  MousePointer2,
  Rocket,
  Send,
  Twitter,
  X
} from "lucide-react";
import {
  architecture,
  contactDetails,
  contactItems,
  dashboardStats,
  hireMailto,
  internships,
  navItems,
  skillGroups,
  stats,
  typedSkills
} from "@/lib/portfolio-data";
import GithubProjects from "@/components/Projects/Projects";

const RESUME_URL = "/resume/Joshua_Resume.pdf";

type ContactFormState = {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
};

const initialContactForm: ContactFormState = {
  name: "",
  email: "",
  phone: "",
  subject: "",
  message: ""
};

async function verifyResume(event: React.MouseEvent<HTMLAnchorElement>) {
  try {
    const response = await fetch(RESUME_URL, { method: "HEAD" });
    if (!response.ok) {
      event.preventDefault();
      window.alert("Resume file is temporarily unavailable. Please contact Joshua by email.");
    }
  } catch {
    event.preventDefault();
    window.alert("Resume file is temporarily unavailable. Please contact Joshua by email.");
  }
}

const reveal = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.7, ease: "easeOut" }
};

function useTyping(words: string[]) {
  const [wordIndex, setWordIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[wordIndex];
    const delay = deleting ? 48 : 92;
    const timeout = window.setTimeout(() => {
      if (!deleting && text === word) {
        setDeleting(true);
        return;
      }
      if (deleting && text === "") {
        setDeleting(false);
        setWordIndex((wordIndex + 1) % words.length);
        return;
      }
      setText(word.slice(0, text.length + (deleting ? -1 : 1)));
    }, text === word ? 1050 : delay);

    return () => window.clearTimeout(timeout);
  }, [deleting, text, wordIndex, words]);

  return text;
}

function AmbientCanvas() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_12%,rgba(56,189,248,0.22),transparent_32%),radial-gradient(circle_at_82%_4%,rgba(255,122,122,0.13),transparent_24%),linear-gradient(135deg,#071A2F_0%,#0A2039_44%,#071A2F_100%)]" />
      <div className="data-lines absolute inset-0 opacity-50" />
      <div className="absolute left-[8%] top-[16%] h-56 w-56 rounded-full border border-electric/20 blur-sm" />
      <div className="absolute bottom-[6%] right-[10%] h-64 w-64 rounded-full border border-mint/10 blur-sm" />
      {Array.from({ length: 34 }).map((_, index) => (
        <span
          key={index}
          className="particle absolute h-1 w-1 rounded-full bg-glow"
          style={{
            left: `${(index * 37) % 100}%`,
            top: `${(index * 53) % 100}%`,
            animationDelay: `${index * 0.17}s`
          }}
        />
      ))}
    </div>
  );
}

function LoadingScreen() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const timeout = window.setTimeout(() => setHidden(true), 1250);
    return () => window.clearTimeout(timeout);
  }, []);

  if (hidden) return null;
  return (
    <motion.div
      className="fixed inset-0 z-50 grid place-items-center bg-navy-950"
      exit={{ opacity: 0 }}
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
    >
      <div className="text-center">
        <motion.div
          className="mx-auto mb-5 grid h-20 w-20 place-items-center rounded-3xl border border-electric/40 bg-white/5 shadow-neon"
          animate={{ rotate: [0, 8, -8, 0], scale: [1, 1.08, 1] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
        >
          <Rocket className="h-9 w-9 text-electric" />
        </motion.div>
        <p className="font-display text-lg text-white">Booting Joshua.backend()</p>
        <div className="mt-4 h-1 w-64 overflow-hidden rounded-full bg-white/10">
          <motion.div className="h-full bg-electric" animate={{ x: ["-100%", "100%"] }} transition={{ repeat: Infinity, duration: 1.1 }} />
        </div>
      </div>
    </motion.div>
  );
}

function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed left-0 right-0 top-0 z-40 border-b border-white/10 bg-navy-950/70 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
        <a href="#home" className="font-display text-xl font-bold text-white">
          Joshua<span className="text-electric">.dev</span>
        </a>
        <div className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className="rounded-full px-4 py-2 text-sm text-mist transition hover:bg-white/10 hover:text-white">
              {item}
            </a>
          ))}
        </div>
        <div className="hidden items-center gap-3 md:flex">
          <a
            href={RESUME_URL}
            download="Joshua_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="magnetic inline-flex items-center gap-2 rounded-full border border-electric/40 bg-white/5 px-4 py-2 text-sm font-semibold text-white shadow-neon"
            onClick={verifyResume}
            aria-label="Download Joshua resume"
          >
            <Download className="h-4 w-4" />
            Resume
          </a>
          <a href={hireMailto} className="magnetic inline-flex items-center gap-2 rounded-full border border-electric/40 bg-electric/10 px-4 py-2 text-sm font-semibold text-white shadow-neon" aria-label="Email Joshua about a backend opportunity">
            <Mail className="h-4 w-4" />
            Hire Me
          </a>
        </div>
        <button
          className="grid h-10 w-10 place-items-center rounded-full border border-electric/30 bg-white/5 text-white md:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-label="Toggle navigation menu"
          aria-expanded={open}
          type="button"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>
      {open && (
        <div className="border-t border-white/10 bg-navy-950/95 px-5 py-4 backdrop-blur-xl md:hidden">
          <div className="mx-auto grid max-w-7xl gap-2">
            {navItems.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="rounded-2xl px-4 py-3 text-sm text-mist transition hover:bg-white/10 hover:text-white"
                onClick={() => setOpen(false)}
              >
                {item}
              </a>
            ))}
            <a
              href={RESUME_URL}
              download="Joshua_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary mt-2 justify-center"
              onClick={(event) => {
                setOpen(false);
                verifyResume(event);
              }}
            >
              <Download className="h-4 w-4" />
              Download Resume
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

function Hero() {
  const typed = useTyping(typedSkills);

  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden px-5 pb-16 pt-28">
      <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
        <motion.div {...reveal}>
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-electric/25 bg-white/5 px-4 py-2 text-sm text-mist backdrop-blur">
            <MousePointer2 className="h-4 w-4 text-electric" />
            Backend systems with product polish
          </div>
          <h1 className="font-display text-5xl font-bold leading-tight text-white sm:text-7xl lg:text-8xl">
            Joshua
            <span className="block bg-gradient-to-r from-white via-glow to-azure bg-clip-text text-4xl text-transparent sm:text-6xl lg:text-7xl">
              Backend Engineer
            </span>
          </h1>
          <p className="mt-6 font-display text-2xl font-semibold text-white sm:text-3xl">
            Building APIs. Designing Systems. Solving Problems.
          </p>
          <div className="mt-6 h-12 font-display text-2xl font-semibold text-electric sm:text-3xl">
            {typed}
            <span className="ml-1 animate-pulse text-white">|</span>
          </div>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-mist">
            Backend developer specializing in Python, Django, and ASP.NET Core, focused on creating secure, scalable, and maintainable applications. Familiar with React, JavaScript, HTML, CSS, and React for seamless frontend integration and modern web application development.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href={RESUME_URL}
              download="Joshua_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="magnetic btn-primary"
              onClick={verifyResume}
            >
              Download Resume <Download className="h-4 w-4" />
            </a>
            <a href="#projects" className="magnetic btn-primary">
              View Projects <ChevronRight className="h-4 w-4" />
            </a>
            <a href="#contact" className="magnetic btn-secondary">
              Contact Me <Send className="h-4 w-4" />
            </a>
          </div>
        </motion.div>
        <motion.div className="relative" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.2 }}>
          <div className="hero-orbit absolute inset-0" />
          <div className="profile-card glass-panel relative overflow-hidden p-3">
            <div className="profile-glow" />
            <Image src="/profile/joshua-hero.png" alt="Joshua profile portrait" width={1000} height={1500} priority className="profile-image" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="section">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <motion.div {...reveal} className="glass-panel about-profile-frame overflow-hidden p-3">
          <Image src="/profile/joshua-about.png" alt="Joshua working at a laptop in a backend development workspace" width={1402} height={1122} className="about-profile-image" loading="lazy" />
        </motion.div>
        <motion.div {...reveal}>
          <p className="eyebrow">About Me</p>
          <h2 className="section-title">Reliable APIs, clean data flows, and thoughtful engineering.</h2>
          <p className="mt-6 text-lg leading-8 text-mist">
            I am a Backend Engineer passionate about building scalable APIs, secure authentication systems, and efficient database-driven applications.
          </p>
          <p className="mt-4 text-lg leading-8 text-mist">
            I have completed internships where I gained real-world experience developing backend solutions using Python, Django, ASP.NET Core, REST APIs, and MySQL.
          </p>
          <p className="mt-4 text-lg leading-8 text-mist">
            I enjoy solving problems, learning new technologies, and creating reliable software.
          </p>
          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="glass-tile text-center">
                <div className="font-display text-3xl font-bold text-white">{stat.value}</div>
                <div className="mt-1 text-sm text-mist">{stat.label}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Modal({ image, title, onClose }: { image: string; title: string; onClose: () => void }) {
  return (
    <motion.div className="fixed inset-0 z-50 grid place-items-center bg-black/70 p-5 backdrop-blur-md" initial={{ opacity: 0 }} animate={{ opacity: 1 }} onClick={onClose}>
      <motion.div className="glass-panel max-w-4xl p-3" initial={{ scale: 0.9, y: 30 }} animate={{ scale: 1, y: 0 }} onClick={(event) => event.stopPropagation()}>
        <button className="absolute right-5 top-5 rounded-full bg-white/10 p-2 text-white transition hover:bg-white/20" onClick={onClose} aria-label="Close modal">
          <X className="h-5 w-5" />
        </button>
        <Image src={image} alt={title} width={1200} height={780} className="rounded-2xl object-cover" />
        <p className="px-2 pb-2 pt-4 font-display text-xl text-white">{title}</p>
      </motion.div>
    </motion.div>
  );
}

function Internships() {
  const [modal, setModal] = useState<(typeof internships)[number] | null>(null);

  return (
    <section id="internships" className="section">
      <div className="mx-auto max-w-5xl">
        <motion.div {...reveal} className="text-center">
          <p className="eyebrow">Internship Timeline</p>
          <h2 className="section-title mx-auto">Real-world backend practice, shaped into production habits.</h2>
        </motion.div>
        <div className="relative mt-14 space-y-8 before:absolute before:left-5 before:top-2 before:h-full before:w-px before:bg-electric/30 md:before:left-1/2">
          {internships.map((item, index) => (
            <motion.div key={item.company} {...reveal} className={`relative grid gap-6 md:grid-cols-2 ${index % 2 ? "" : "md:[&>*:first-child]:col-start-2"}`}>
              <div className="absolute left-3 top-8 h-4 w-4 rounded-full border-4 border-navy-950 bg-electric shadow-neon md:left-[calc(50%-8px)]" />
              <button onClick={() => setModal(item)} className="glass-panel group ml-12 p-6 text-left transition hover:-translate-y-1 hover:shadow-neon md:ml-0">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="font-display text-2xl font-semibold text-white">{item.company}</h3>
                    <p className="text-sm text-mist">{item.location}</p>
                  </div>
                  <span className="rounded-full bg-electric/10 px-3 py-1 text-sm text-electric">{item.role}</span>
                </div>
                <div className="mt-5 flex flex-wrap gap-2">
                  {item.points.map((point) => (
                    <span key={point} className="badge">{point}</span>
                  ))}
                </div>
                <p className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-white">
                  View certificate <ExternalLink className="h-4 w-4 transition group-hover:translate-x-1" />
                </p>
              </button>
            </motion.div>
          ))}
        </div>
      </div>
      {modal && <Modal image={modal.image} title={`${modal.company} Internship Certificate`} onClose={() => setModal(null)} />}
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="section">
      <div className="mx-auto max-w-7xl">
        <motion.div {...reveal}>
          <p className="eyebrow">Skills</p>
          <h2 className="section-title">A backend-first toolkit with enough frontend fluency to ship complete products.</h2>
        </motion.div>
        <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {skillGroups.map((group) => {
            const Icon = group.icon;
            return (
              <motion.div key={group.title} {...reveal} className="tilt-card glass-panel p-6">
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-electric/10 text-electric shadow-neon">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="font-display text-2xl font-semibold text-white">{group.title}</h3>
                <div className="mt-5 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span key={item} className="badge">{item}</span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Architecture() {
  return (
    <section id="architecture" className="section">
      <div className="mx-auto max-w-7xl">
        <motion.div {...reveal} className="text-center">
          <p className="eyebrow">Backend Architecture</p>
          <h2 className="section-title mx-auto">Watch an API request move from client to database.</h2>
        </motion.div>
        <motion.div {...reveal} className="architecture-flow mt-12">
          {architecture.map((stage, index) => {
            const Icon = stage.icon;
            return (
              <div key={stage.label} className="stage">
                <Icon className="h-7 w-7 text-electric" />
                <span>{stage.label}</span>
                {index < architecture.length - 1 && <ChevronRight className="flow-arrow h-6 w-6" />}
              </div>
            );
          })}
          <span className="packet packet-one" />
          <span className="packet packet-two" />
        </motion.div>
      </div>
    </section>
  );
}

function Dashboard() {
  return (
    <section className="section">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-5 md:grid-cols-4">
          {dashboardStats.map((stat) => {
            const Icon = stat.icon;
            return (
              <motion.div key={stat.label} {...reveal} className="glass-tile">
                <Icon className="mb-5 h-7 w-7 text-electric" />
                <div className="font-display text-4xl font-bold text-white">{stat.value}</div>
                <div className="mt-2 text-sm text-mist">{stat.label}</div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Terminal() {
  const commands = useMemo(
    () => ({
      about: "Backend fresher focused on scalable APIs, authentication, and database-driven software.",
      skills: "Python, Django, ASP.NET Core, FastAPI, REST API, JWT, MySQL, Git, Postman.",
      projects: "Shopping API, Partner Management System, Company Management System, AI Employee Generator.",
      contact: "Email Joshua for backend fresher roles and internship-to-hire opportunities."
    }),
    []
  );
  const [input, setInput] = useState("about");
  const output = commands[input.toLowerCase() as keyof typeof commands] ?? "Try about, skills, projects, or contact.";

  return (
    <section id="terminal" className="section">
      <motion.div {...reveal} className="mx-auto max-w-4xl glass-panel overflow-hidden">
        <div className="flex items-center gap-2 border-b border-white/10 bg-white/5 px-5 py-3">
          <span className="h-3 w-3 rounded-full bg-coral" />
          <span className="h-3 w-3 rounded-full bg-yellow-300" />
          <span className="h-3 w-3 rounded-full bg-mint" />
          <span className="ml-3 text-sm text-mist">interactive-command-terminal</span>
        </div>
        <div className="space-y-4 p-6 font-mono text-sm">
          <p className="text-mint">$ help</p>
          <p className="text-mist">Available commands: about, skills, projects, contact</p>
          <label className="flex flex-wrap items-center gap-2 text-white">
            <span className="text-electric">$</span>
            <input value={input} onChange={(event) => setInput(event.target.value)} className="min-w-0 flex-1 bg-transparent outline-none" aria-label="Terminal command" />
          </label>
          <p className="rounded-2xl border border-electric/20 bg-black/20 p-4 text-mist">{output}</p>
        </div>
      </motion.div>
    </section>
  );
}

function ResumeAndContact() {
  const [form, setForm] = useState<ContactFormState>(initialContactForm);
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [statusMessage, setStatusMessage] = useState("");

  const updateField = (field: keyof ContactFormState, value: string) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  const submitContact = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "sending") return;

    if (!form.name.trim() || !form.email.trim() || !form.subject.trim() || !form.message.trim()) {
      setStatus("error");
      setStatusMessage("Please complete name, email, subject, and message before sending.");
      return;
    }

    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      setStatus("error");
      setStatusMessage("Email service is not configured yet. Please email Joshua directly.");
      return;
    }

    const now = new Date();
    setStatus("sending");
    setStatusMessage("Sending your message...");

    try {
      await emailjs.send(
        serviceId,
        templateId,
        {
          to_email: contactDetails.primaryEmail,
          cc_email: contactDetails.secondaryEmail,
          sender_name: form.name.trim(),
          sender_email: form.email.trim(),
          phone_number: form.phone.trim() || "Not provided",
          subject: form.subject.trim(),
          message: form.message.trim(),
          submission_date: now.toLocaleDateString(),
          submission_time: now.toLocaleTimeString()
        },
        { publicKey }
      );
      setStatus("success");
      setStatusMessage("Message sent successfully. Thank you for reaching out.");
      setForm(initialContactForm);
    } catch {
      setStatus("error");
      setStatusMessage("Unable to send right now. Please try again or email Joshua directly.");
    }
  };

  return (
    <>
      <section id="resume" className="section">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.95fr_1.05fr]">
          <motion.div {...reveal}>
            <p className="eyebrow">Resume</p>
            <h2 className="section-title">A focused backend resume with a premium preview.</h2>
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href={RESUME_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
                onClick={verifyResume}
              >
                <FileText className="h-4 w-4" /> View Resume
              </a>
              <a
                href={RESUME_URL}
                download="Joshua_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
                onClick={verifyResume}
              >
                <Download className="h-4 w-4" /> Download Resume
              </a>
            </div>
          </motion.div>
          <motion.div {...reveal} className="resume-paper">
            <div className="flex items-start justify-between border-b border-slate-300 pb-5">
              <div>
                <h3 className="font-display text-3xl font-bold text-slate-950">Joshua</h3>
                <p className="text-slate-600">Backend Engineer</p>
              </div>
              <span className="rounded-full bg-sky-100 px-3 py-1 text-sm font-semibold text-sky-700">2026 Graduate</span>
            </div>
            <div className="mt-6 grid gap-4 text-sm text-slate-700 sm:grid-cols-2">
              <p>Python, Django, ASP.NET Core, FastAPI</p>
              <p>REST APIs, JWT Authentication, MySQL</p>
              <p>2 internships with backend delivery exposure</p>
              <p>12+ projects across APIs and automation</p>
            </div>
          </motion.div>
        </div>
      </section>
      <section id="contact" className="section">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <motion.div {...reveal}>
            <p className="eyebrow">Contact</p>
            <h2 className="section-title">Ready for backend fresher roles and meaningful product work.</h2>
            <div className="mt-8 space-y-3">
              {contactItems.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.label}
                    href={item.href ?? undefined}
                    target={item.href?.startsWith("http") ? "_blank" : undefined}
                    rel={item.href?.startsWith("http") ? "noopener noreferrer" : undefined}
                    aria-label={`${item.label}: ${item.value}`}
                    className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-4 transition hover:border-electric/40 hover:bg-white/[0.07]"
                  >
                    <Icon className="h-5 w-5 text-electric" />
                    <div>
                      <p className="text-sm text-mist">{item.label}</p>
                      <p className="font-medium text-white">{item.value}</p>
                    </div>
                  </a>
                );
              })}
            </div>
          </motion.div>
          <motion.form {...reveal} className="glass-panel space-y-4 p-6" onSubmit={submitContact}>
            <input className="field" placeholder="Your name" aria-label="Your name" value={form.name} onChange={(event) => updateField("name", event.target.value)} required />
            <input className="field" placeholder="Email address" aria-label="Email address" type="email" value={form.email} onChange={(event) => updateField("email", event.target.value)} required />
            <input className="field" placeholder="Phone number (optional)" aria-label="Phone number optional" type="tel" value={form.phone} onChange={(event) => updateField("phone", event.target.value)} />
            <input className="field" placeholder="Subject" aria-label="Subject" value={form.subject} onChange={(event) => updateField("subject", event.target.value)} required />
            <textarea className="field min-h-36 resize-none" placeholder="Message" aria-label="Message" value={form.message} onChange={(event) => updateField("message", event.target.value)} required />
            {statusMessage && (
              <p className={`rounded-2xl border px-4 py-3 text-sm ${status === "success" ? "border-mint/30 bg-mint/10 text-mint" : "border-coral/30 bg-coral/10 text-coral"}`} role="status" aria-live="polite">
                {statusMessage}
              </p>
            )}
            <button className="btn-primary w-full justify-center disabled:cursor-not-allowed disabled:opacity-70" type="submit" disabled={status === "sending"}>
              {status === "sending" ? <span className="h-4 w-4 animate-spin rounded-full border-2 border-navy-950 border-t-transparent" /> : <Send className="h-4 w-4" />}
              {status === "sending" ? "Sending..." : "Send Message"}
            </button>
          </motion.form>
        </div>
      </section>
    </>
  );
}

function BackToTop() {
  return (
    <button
      className="fixed bottom-5 right-5 z-40 grid h-12 w-12 place-items-center rounded-full border border-electric/40 bg-navy-850/80 text-electric shadow-neon backdrop-blur transition hover:-translate-y-1"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Back to top"
    >
      <ArrowUp className="h-5 w-5" />
    </button>
  );
}

export default function Home() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });
  const mainRef = useRef<HTMLElement>(null);
  const glow = useTransform(scrollYProgress, [0, 1], ["0 0 32px rgba(0,191,255,.25)", "0 0 54px rgba(114,242,177,.25)"]);

  useEffect(() => {
    const lenis = new Lenis({ lerp: 0.08, smoothWheel: true });
    const raf = (time: number) => {
      lenis.raf(time);
      requestAnimationFrame(raf);
    };
    requestAnimationFrame(raf);
    return () => lenis.destroy();
  }, []);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".tilt-card, .project-card").forEach((card) => {
        gsap.to(card, {
          y: -8,
          scrollTrigger: {
            trigger: card,
            start: "top bottom",
            end: "bottom top",
            scrub: 1
          }
        });
      });
    }, mainRef);
    return () => ctx.revert();
  }, []);

  return (
    <>
      <LoadingScreen />
      <AmbientCanvas />
      <motion.div className="fixed left-0 top-0 z-50 h-1 origin-left bg-electric" style={{ scaleX, boxShadow: glow }} />
      <Header />
      <main ref={mainRef}>
        <Hero />
        <About />
        <Internships />
        <Skills />
        <GithubProjects />
        <Architecture />
        <Dashboard />
        <Terminal />
        <ResumeAndContact />
      </main>
      <footer className="border-t border-white/10 px-5 py-10 text-center text-mist">
        <p className="font-display text-xl text-white">Designed and Developed by Joshua</p>
        <p className="mt-2">Backend Engineer</p>
        <div className="mt-4 flex flex-wrap justify-center gap-4 text-sm">
          <a href={`mailto:${contactDetails.primaryEmail}`} className="transition hover:text-white" aria-label="Email Joshua">
            {contactDetails.primaryEmail}
          </a>
          <a href={contactDetails.linkedInUrl} target="_blank" rel="noopener noreferrer" className="transition hover:text-white" aria-label="Open Joshua LinkedIn profile">
            {contactDetails.linkedInLabel}
          </a>
          <a href={contactDetails.githubUrl} target="_blank" rel="noopener noreferrer" className="transition hover:text-white" aria-label="Open Joshua GitHub profile">
            {contactDetails.githubLabel}
          </a>
          <a href={contactDetails.twitterUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 transition hover:text-white" aria-label="Open Joshua Twitter X profile">
            <Twitter className="h-4 w-4 text-electric" />
            {contactDetails.twitterLabel}
          </a>
        </div>
        <p className="mt-2">© 2026</p>
      </footer>
      <BackToTop />
    </>
  );
}
