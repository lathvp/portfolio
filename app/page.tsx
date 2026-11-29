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
      "Windows Installation & Configuration",
      "Driver & Firmware Updates",
      "Printer Setup & Diagnostics",
      "Remote Support Tools",
      "Basic Networking (LAN Cabling)",
    ],
  },
  {
    title: "Hardware & Automation",
    skills: [
      "PC Assembly & Upgrades",
      "Preventive Maintenance",
      "Arduino & Marlin Firmware",
      "Stepper Motors & Sensors",
      "3D Printing (Ultimaker Cura)",
    ],
  },
  {
    title: "Software & Tools",
    skills: [
      "Python",
      "Java",
      "Basic SQL",
      "React & Next.js",
      "Git & GitHub",
      "Microsoft Office",
    ],
  },
];

type Project = {
  title: string;
  description: string;
  role?: string;
  tools?: string[];
  highlights?: string[];
  videoId?: string;
  link?: string;
};

const PROJECTS: Project[] = [
  {
    title: "3D Cement/Clay Printer with Curing Machine",
    description:
      "Undergraduate thesis (4-member team, 2024): a 3D printer that builds custom precast cement/clay designs without traditional molds. A curing system works layer by layer during printing to cut the days normally spent waiting for precast to harden.",
    role: "Project Manager",
    highlights: [
      "Built a model-to-print workflow: 3D models sliced in Ultimaker Cura into G-code, read by Marlin firmware on an Arduino Mega 2560",
      "Drove the X, Y and Z axes with NEMA 17/23 stepper motors through TB6600 and DRV8825 drivers, with endstop switches for homing",
      "Integrated a curing system that heats each finished layer at 160°C, triggered by ultrasonic sensors, with a fan cooling system",
      "Troubleshot hardware during testing: endstop wiring, extruder and pump sync, unstable heater connections, and a voltage problem on the controller board",
    ],
    tools: [
      "Arduino Mega 2560",
      "Marlin Firmware",
      "Ultimaker Cura",
      "Pronterface",
      "Stepper Motors",
      "Ultrasonic & NTC Sensors",
    ],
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
    company: "YMCom Computer Supplies · Bulacan",
    period: "Mar 2025 – May 2025",
    highlights: [
      "Assembled custom PCs (CPU, motherboard, RAM, SSD, GPU, PSU) with clean cable management for airflow, then tested each build",
      "Diagnosed and repaired PC issues: replaced faulty drives, reinstalled Windows, and updated drivers and firmware",
      "Troubleshot printers for print-quality problems, paper jams and hardware faults",
      "Recommended components based on each customer's needs and budget, explaining technical options in plain language",
      "Maintained inventory of computer supplies and coordinated product availability with the sales team",
    ],
  },
  {
    role: "Project Manager, Capstone Project",
    company: "STI College San Jose del Monte",
    period: "Jul 2023 – Dec 2024",
    highlights: [
      "Led a 4-member team building a 3D cement/clay printer, coordinating hardware, software and mechanical work",
      "Organized assembly, calibration, testing and troubleshooting, and kept schedules and task assignments on track",
      "Managed technical documentation and progress reports, and coordinated with suppliers and industry interviewees",
    ],
  },
  {
    role: "Assistant Operator",
    company: "ASAFE Aldrin Printing Services · Bulacan",
    period: "Apr 2019 – Mar 2020",
    highlights: [
      "Operated printing equipment and supported daily production",
      "Helped senior operators with equipment setup and troubleshooting",
      "Maintained quality control so projects finished on time and accurately",
    ],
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
          I&apos;m a Computer Engineering graduate of STI College San Jose del Monte
          (2025) looking to grow in IT support and automation. During my OJT at YMCom
          Computer Supplies, I built and upgraded PCs, reinstalled and configured
          Windows, and troubleshot computers and printers for real customers. For my
          thesis, I served as project manager of a team that built a 3D cement/clay
          printer with a curing system, working hands-on with Arduino, Marlin firmware,
          stepper motors and sensors. I enjoy finding the root cause of a problem and
          explaining the fix in a way anyone can understand.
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
              {p.role && (
                <p className="mt-1 text-sm text-blue-500 font-medium">My role: {p.role}</p>
              )}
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
