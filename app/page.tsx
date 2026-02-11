"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export default function Home() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  if (!mounted) return null;

  return (
    <main className="min-h-screen bg-background text-foreground transition-colors duration-300">
      <div className="background-animation" />


      {/* Navbar */}
  <nav className="fixed top-0 left-0 right-0 backdrop-blur-md bg-background/70 border-b z-50">
  <div className="flex justify-between items-center px-8 py-4 max-w-6xl mx-auto">
    <h1 className="font-bold text-lg">Lathaniel Pamisa</h1>
<div className="flex gap-6 text-sm">
  <a href="#about" className="hover:text-blue-500">About</a>
  <a href="#skills" className="hover:text-blue-500">Skills</a>
  <a href="#projects" className="hover:text-blue-500">Projects</a>
  <a href="#experience" className="hover:text-blue-500">Experience</a>
  <a href="#contact" className="hover:text-blue-500">Contact</a>

  <button
    onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
    className="px-3 py-1 border rounded-md hover:bg-white/10 transition"
  >
      {theme === "dark" ? "Light Mode" : "Dark Mode"}
      </button>
    </div>
  </div>
</nav>

      {/* Hero */}
      <section className="text-center py-24 px-6 mt-24">
  <div className="flex flex-col items-center">

    <Image
      src="/images/profile.jpg"
      alt="Lathaniel Pamisa"
      width={160}
      height={160}
      className="rounded-full border-4 border-white/20 shadow-lg mb-6"
    />

    <motion.h2
      initial={{ opacity: 0, y: -40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent"
    >
      AI • Automation • 3D Printing
    </motion.h2>

    <motion.p
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.4 }}
      className="mt-6 text-lg max-w-2xl"
    >
      Computer Engineering graduate focused on intelligent systems,
      automation technologies, and innovative 3D printing solutions.
    </motion.p>

  </div>
</section >

      {/* About */}
      <section id="about" className="max-w-4xl mx-auto px-6 py-20">
        <h3 className="text-3xl font-semibold mb-6">About</h3>
        <p className="leading-relaxed">
          I am passionate about developing smart systems that combine software and hardware integration.
          My academic and hands-on experiences focus on automation, system efficiency, and modern
          manufacturing solutions using emerging technologies.
        </p>
      </section>

      {/* Skills */}
      <section id="skills" className="max-w-4xl mx-auto px-6 py-20">
        <h3 className="text-3xl font-semibold mb-8">Technical Skills</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {[
            "Java",
            "Next.js",
            "React",
            "Tailwind CSS",
            "Git & GitHub",
            "Basic Networking",
            "Windows System Configuration",
            "Remote Support Tools",
            "3D Printing Workflow",
            "AI & Automation Systems",
          ].map((skill) => (
            <motion.div
              key={skill}
              whileHover={{ scale: 1.05 }}
              className="border p-4 rounded-xl text-center"
            >
              {skill}
            </motion.div>
          ))}
        </div>
      </section>

      {/* Thesis Project */}
      <section id="projects"className="max-w-4xl mx-auto px-6 py-20">
        <h3 className="text-3xl font-semibold mb-8">Featured Project</h3>

        <div className="border rounded-2xl p-6">
          <h4 className="text-xl font-bold">
            3D Cement/Clay Printer with Integrated Curing System
          </h4>
          <p className="mt-4">
            Developed a 3D cement/clay printer capable of producing customized
            precast designs without traditional molds. The system integrates
            a curing mechanism to reduce solidification time and improve
            production efficiency through slicing software-based model generation.
          </p>

          <div className="mt-6">
            <iframe
              className="w-full h-80 md:h-96 rounded-xl"
              src="https://www.youtube.com/embed/Aq5WXmQQooo"
              title="Thesis Video"
              allowFullScreen
            ></iframe>
          </div>
        </div>
      </section>

      {/* Experience */}
      <section id="experience" className="max-w-4xl mx-auto px-6 py-20">
        <h3 className="text-3xl font-semibold mb-6">Experience</h3>
        <ul className="space-y-4">
          <li>
            <strong>Tech & Sales Representative (OJT)</strong> – YMCom Computer Supplies
          </li>
          <li>
            <strong>Assistant Operator</strong> – ASAFE Aldrin Printing Services
          </li>
        </ul>
      </section>

      {/* Contact */}
      <section id="contact" className="max-w-4xl mx-auto px-6 py-20 text-center">
        <h3 className="text-3xl font-semibold mb-6">Contact</h3>
        <p>Email: lathanielpamisa0413@gmail.com</p>
        <p>GitHub: github.com/lathvp</p>
        <p>LinkedIn: linkedin.com/in/lathaniel-pamisa-b7100036a</p>
      </section>
<button
  onClick={() => window.scrollTo({ top: 1000, behavior: "smooth" })}
>
  Test Scroll
</button>

    </main>
  );
}
