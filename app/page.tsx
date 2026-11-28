"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import { useState } from "react";
import { ThemeToggle } from "./components/theme-toggle";

// ---------------------------------------------------------------------------
// I-edit mo lang ang mga data sa ibaba — hindi mo na kailangang galawin ang layout.
// ---------------------------------------------------------------------------

// Ilagay ang resume mo sa /public/resume.pdf, tapos gawin itong "/resume.pdf".
// Habang walang laman, hindi lalabas ang "Download Resume" button.
const RESUME_URL = "";

const NAV_LINKS = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
];

const SKILL_GROUPS = [
  {
    title: "IT Support",
    skills: [
      "Hardware & Software Troubleshooting",
      "Windows System Configuration",
      "Remote Support Tools",
      "Basic Networking",
    ],
  },
  {
    title: "Automation & Hardware",
    skills: [
      "3D Printing Workflow",
      "Hardware–Software Integration",
      // Halimbawa ng puwedeng idagdag kapag natutunan mo na:
      // "PowerShell Scripting", "Python Automation", "Arduino"
    ],
  },
  {
    title: "Development",
    skills: ["Java", "React", "Next.js", "Tailwind CSS", "Git & GitHub"],
  },
];

type Project = {
  title: string;
  description: string;
  tools?: string[];
  highlights?: string[];
  videoId?: string;
  link?: string;
};

const PROJECTS: Project[] = [
  {
    title: "3D Cement/Clay Printer with Integrated Curing System",
    description:
      "Undergraduate thesis: a 3D cement/clay printer that produces customized precast designs without traditional molds. An integrated curing mechanism reduces solidification time, and models are generated through slicing software.",
    // TODO: Ilagay ang mga totoong tools na ginamit, hal. ["Arduino", "Marlin Firmware", "Cura"]
    tools: [],
    // TODO: Ilagay kung ano mismo ang ginawa MO at anumang resulta na may numero.
    // Hal: "Built and calibrated the stepper motor and extruder system"
    //      "Reduced curing time from X hours to Y hours"
    highlights: [],
    videoId: "Aq5WXmQQooo",
  },
  // Magdagdag pa ng projects dito, hal. home lab, PC build, automation script:
  // {
  //   title: "Home Network Setup",
  //   description: "...",
  //   tools: ["Router config", "VLAN"],
  //   link: "https://github.com/lathvp/...",
  // },
];

type Job = {
  role: string;
  company: string;
  period?: string; // hal. "Jan 2024 – Apr 2024"
  highlights?: string[];
};

const EXPERIENCE: Job[] = [
  {
    role: "Tech & Sales Representative (OJT)",
    company: "YMCom Computer Supplies",
    period: "", // TODO: ilagay ang dates
    // TODO: 2–3 bullets ng totoong ginawa mo, hal:
    // "Diagnosed and repaired customer PCs and laptops"
    // "Assisted customers in choosing compatible components"
    highlights: [],
  },
  {
    role: "Assistant Operator",
    company: "ASAFE Aldrin Printing Services",
    period: "", // TODO: ilagay ang dates
    highlights: [],
  },
];

const CONTACTS = [
  {
    label: "Email",
    value: "lathanielpamisa0413@gmail.com",
    href: "mailto:lathanielpamisa0413@gmail.com",
  },
  { label: "GitHub", value: "github.com/lathvp", href: "https://github.com/lathvp" },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/lathaniel-pamisa-b7100036a",
    href: "https://www.linkedin.com/in/lathaniel-pamisa-b7100036a",
  },
];

// ---------------------------------------------------------------------------

function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <motion.section
      id={id}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5 }}
      className="max-w-4xl mx-auto px-6 py-16 md:py-20"
    >
      <h3 className="text-3xl font-semibold mb-8">{title}</h3>
      {children}
    </motion.section>
  );
}

function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="text-xs px-2.5 py-1 rounded-full border border-foreground/15 bg-foreground/5">
      {children}
    </span>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main className="min-h-screen bg-background text-foreground transition-colors duration-300">
      <div className="background-animation" />

      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 backdrop-blur-md bg-background/70 border-b border-foreground/10 z-50">
        <div className="flex justify-between items-center px-6 md:px-8 py-4 max-w-6xl mx-auto">
          <a href="#" className="font-bold text-lg">
            Lathaniel Pamisa
          </a>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-6 text-sm">
            {NAV_LINKS.map((l) => (
              <a key={l.href} href={l.href} className="hover:text-blue-500 transition-colors">
                {l.label}
              </a>
            ))}
            <ThemeToggle />
          </div>

          {/* Mobile controls */}
          <div className="flex md:hidden items-center gap-3">
            <ThemeToggle />
            <button
              onClick={() => setMenuOpen((o) => !o)}
              aria-label="Toggle menu"
              aria-expanded={menuOpen}
              className="px-3 py-1 border border-foreground/20 rounded-md text-sm"
            >
              {menuOpen ? "Close" : "Menu"}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="md:hidden flex flex-col px-6 pb-4 gap-3 text-sm">
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setMenuOpen(false)}
                className="py-1 hover:text-blue-500"
              >
                {l.label}
              </a>
            ))}
          </div>
        )}
      </nav>

      {/* Hero */}
      <section className="text-center pt-36 pb-16 px-6">
        <div className="flex flex-col items-center">
          <Image
            src="/images/profile.jpg"
            alt="Lathaniel Pamisa"
            width={160}
            height={160}
            priority
            className="rounded-full border-4 border-foreground/15 shadow-lg mb-6 object-cover"
          />

          <motion.h2
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent"
          >
            IT Support & Automation
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="mt-6 text-lg max-w-2xl opacity-90"
          >
            Computer Engineering graduate who enjoys solving hardware and software
            problems and building systems that make work faster and more reliable.
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-8 flex flex-wrap justify-center gap-3"
          >
            <a
              href="#contact"
              className="px-5 py-2.5 rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-700 transition"
            >
              Contact Me
            </a>
            {RESUME_URL && (
              <a
                href={RESUME_URL}
                download
                className="px-5 py-2.5 rounded-lg border border-foreground/20 font-medium hover:bg-foreground/5 transition"
              >
                Download Resume
              </a>
            )}
          </motion.div>
        </div>
      </section>

      {/* About */}
      <Section id="about" title="About">
        <p className="leading-relaxed">
          I&apos;m a Computer Engineering graduate looking to grow in IT support and
          automation. I like understanding how systems work end to end, from hardware
          and operating systems to the software that ties them together, and finding
          ways to troubleshoot issues quickly and automate repetitive work. My thesis
          on a 3D cement/clay printer gave me hands-on experience integrating
          mechanical, electronic, and software components into one working system.
        </p>
      </Section>

      {/* Skills */}
      <Section id="skills" title="Technical Skills">
        <div className="grid gap-6 md:grid-cols-3">
          {SKILL_GROUPS.map((group) => (
            <div key={group.title} className="border border-foreground/15 rounded-xl p-5">
              <h4 className="font-semibold mb-3 text-blue-500">{group.title}</h4>
              <ul className="space-y-2 text-sm">
                {group.skills.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      {/* Projects */}
      <Section id="projects" title="Projects">
        <div className="space-y-8">
          {PROJECTS.map((p) => (
            <div key={p.title} className="border border-foreground/15 rounded-2xl p-6">
              <h4 className="text-xl font-bold">{p.title}</h4>
              <p className="mt-4 leading-relaxed">{p.description}</p>

              {p.highlights && p.highlights.length > 0 && (
                <ul className="mt-4 list-disc pl-5 space-y-1">
                  {p.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              )}

              {p.tools && p.tools.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-2">
                  {p.tools.map((t) => (
                    <Tag key={t}>{t}</Tag>
                  ))}
                </div>
              )}

              {p.videoId && (
                <div className="mt-6 aspect-video">
                  <iframe
                    className="w-full h-full rounded-xl"
                    src={`https://www.youtube-nocookie.com/embed/${p.videoId}`}
                    title={`${p.title} video`}
                    loading="lazy"
                    allow="accelerometer; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              )}

              {p.link && (
                <a
                  href={p.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block mt-4 text-blue-500 hover:underline"
                >
                  View project →
                </a>
              )}
            </div>
          ))}
        </div>
      </Section>

      {/* Experience */}
      <Section id="experience" title="Experience">
        <div className="space-y-6">
          {EXPERIENCE.map((job) => (
            <div key={job.role + job.company} className="border-l-2 border-blue-500 pl-5">
              <div className="flex flex-wrap justify-between gap-x-4">
                <h4 className="font-semibold">{job.role}</h4>
                {job.period && <span className="text-sm opacity-70">{job.period}</span>}
              </div>
              <p className="opacity-80">{job.company}</p>
              {job.highlights && job.highlights.length > 0 && (
                <ul className="mt-2 list-disc pl-5 space-y-1 text-sm">
                  {job.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </Section>

      {/* Contact */}
      <Section id="contact" title="Contact">
        <p className="mb-6">
          Open to IT support and automation roles. Feel free to reach out.
        </p>
        <div className="grid gap-4 sm:grid-cols-3">
          {CONTACTS.map((c) => (
            <a
              key={c.label}
              href={c.href}
              target={c.href.startsWith("http") ? "_blank" : undefined}
              rel={c.href.startsWith("http") ? "noopener noreferrer" : undefined}
              className="border border-foreground/15 rounded-xl p-4 hover:border-blue-500 transition break-words"
            >
              <span className="block text-sm opacity-70">{c.label}</span>
              <span className="text-sm font-medium">{c.value}</span>
            </a>
          ))}
        </div>
      </Section>

      <footer className="text-center text-sm opacity-60 py-10">
        © {new Date().getFullYear()} Lathaniel Pamisa
      </footer>
    </main>
  );
}
