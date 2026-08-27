import "./App.css";
import { motion, useInView, animate } from "framer-motion";
import type { Variants } from "framer-motion";
import { useEffect, useRef } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Search,
  PenTool,
  Code2,
  Rocket,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";
import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";

import portrait from "./assets/profile-placeholder.jpg";
import projectTasks from "./assets/project-tasks.jpg";
import projectGames from "./assets/project-games.jpg";
import projectSocial from "./assets/project-social.jpg";
import projectMasar from "./assets/project-masar.png";

const projects = [
  {
    title: "Projects & Tasks Manager",
    tagline: "A Trello-style workspace with priorities, dates & auth.",
    description:
      "Create projects with todo tasks, set priorities and due dates on a calendar. Full CRUD against a Supabase database, with authentication powered by Auth.js. Built end-to-end with Next.js.",
    stack: ["Next.js", "Supabase", "Auth.js", "Tailwind"],
    image: projectTasks,
    index: "01",
    link: "https://the-atelier-eta.vercel.app/",
  },
  {
    title: "Masar educational platform",
    tagline: "A platform for educational content and courses.",
    description:
      "Full-stack educational platform inspired by Coursera and Udemy Developed utilizing Next.js, TypeScript, and Tailwind CSS for the frontend interface, integrated with Supabase for backend data management ",
    stack: ["Next.js", "TypeScript", "Tailwind", "Supabase"],
    image: projectMasar,
    index: "02",
    link: "https://masar-platform-plum.vercel.app/",
  },
  {
    title: "Game Vault",
    tagline: "A Steam-inspired catalog with live game data & news.",
    description:
      "Browse games sourced from public APIs, view details and read the latest gaming news from a separate news API. Polished UI built with React, Tailwind and Material UI components.",
    stack: ["React.js", "Tailwind", "Material UI", "REST APIs"],
    image: projectGames,
    index: "03",
    link: "https://game-vault-beige-ten.vercel.app/",
  },
  {
    title: "Social App",
    tagline: "Publish posts, drop comments, explore profiles.",
    description:
      "A Facebook-style social experience: create posts, comment on what others share, and explore user profiles in a clean responsive feed.",
    stack: ["React.js", "Tailwind", "Supabase"],
    image: projectSocial,
    index: "04",
    link: "https://react-social-app-three.vercel.app/",
  },
];

const skills = [
  "Next.js",
  "React.js",
  "JavaScript",
  "TypeScript",
  "Tailwind CSS",
  "Material UI",
  "Supabase",
  "Auth.js",
  "REST APIs",
  "Redux Toolkit",
  "Caching",
  "Responsive UI",
];

const stats = [
  { value: "10+", label: "Projects Completed" },
  { value: "10+", label: "Technologies Mastered" },
  { value: "3+", label: "Years Experience" },
  { value: "100%", label: "Responsive & Accessible" },
];

const process = [
  {
    icon: Search,
    step: "01",
    title: "Discover",
    text: "I dig into the product, users and requirements before writing a line of code.",
  },
  {
    icon: PenTool,
    step: "02",
    title: "Design",
    text: "I shape clean, usable interfaces focused on clarity and impact.",
  },
  {
    icon: Code2,
    step: "03",
    title: "Develop",
    text: "I build with modern tools — React, Next.js, TypeScript — and clean, efficient code.",
  },
  {
    icon: Rocket,
    step: "04",
    title: "Launch",
    text: "I test, refine and ship experiences that perform on every device.",
  },
];

const navLinks = ["Home", "Work", "Skills", "Process", "Contact"];

function Logo() {
  return (
    <a href="#home" className="flex items-center gap-2.5">
      <span className="flex h-8 w-8 items-center justify-center rounded-sm bg-primary text-primary-foreground">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 120 120"
          width="48"
          height="48"
          className="drop-shadow-sm hover:scale-105 transition-transform duration-300"
        >
          <rect width="120" height="120" rx="16" fill="#5A6650" />

          <g
            fill="none"
            stroke="#F4F1EA"
            strokeWidth="6"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M 22 42 L 10 60 L 22 78" />

            <path d="M 32 42 L 39 78 L 46 58 L 53 78 L 60 42" />

            <path d="M 70 42 L 70 78 M 70 60 L 88 60 M 88 42 L 88 78" />

            <path d="M 98 42 L 110 60 L 98 78" />
          </g>
        </svg>
      </span>
      <span className="leading-tight">
        <span className="block text-[0.8125rem] font-semibold tracking-[0.14em] uppercase">
          Wesam
        </span>
        <span className="block text-[0.5625rem] font-medium tracking-[0.28em] uppercase text-muted-foreground">
          Front-End Developer
        </span>
      </span>
    </a>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Logo />
        <nav
          className="hidden items-center gap-8 md:flex"
          aria-label="Main navigation"
        >
          {navLinks.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="text-[0.6875rem] font-medium tracking-[0.18em] uppercase text-muted-foreground transition-colors hover:text-foreground"
            >
              {link}
            </a>
          ))}
        </nav>
        <a href="#contact" className="btn-primary-sage hidden md:inline-flex">
          Let's Talk <ArrowRight className="h-3.5 w-3.5" />
        </a>
      </div>
    </header>
  );
}

const letterVariant: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
};

// 2. Define the TypeScript interface for the props
interface AnimatedTextProps {
  text: string;
}

// 3. Define AnimatedText OUTSIDE the Hero component
const AnimatedText = ({ text }: AnimatedTextProps) => (
  <>
    {text.split("").map((char, index) => (
      <motion.span
        key={index}
        variants={letterVariant}
        // This preserves the space while allowing natural line breaks
        className={char === " " ? "whitespace-pre" : ""}
      >
        {char === " " ? " " : char}
      </motion.span>
    ))}
  </>
);

// 4. Now your Hero component stays clean and performant
function Hero() {
  const typewriterContainer: Variants = {
    hidden: { opacity: 1 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.04,
        delayChildren: 0.2,
      },
    },
  };

  return (
    <section id="home" className="relative overflow-hidden">
      {/* Adjusted base padding and gap for tiny screens, scaling up at sm: */}
      <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 pt-10 py-12 sm:gap-12 sm:px-6 sm:py-16 md:grid-cols-2 md:py-16 overflow-x-hidden">
        <div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="section-label mb-6"
          >
            Front-End Development That Connects
          </motion.p>

          <motion.h1
            variants={typewriterContainer}
            initial="hidden"
            animate="visible"
            // Start at 2rem for tiny screens, step up to 4xl at sm:, then your original md: sizes
            className="heading-serif text-3xl max-[350px]:text-2xl leading-tight sm:text-4xl sm:leading-[1.15] md:text-[3.25rem] md:leading-[1.12] break-words"
          >
            <span className="block">
              <AnimatedText text="I build digital" />
            </span>
            <span className="block">
              <AnimatedText text="experiences that are" />
            </span>
            <span className="block">
              <AnimatedText text="intuitive, performant" />
            </span>
            <span className="block">
              <AnimatedText text="and impactful." />
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.5, duration: 0.5 }}
            className="mt-7 max-w-md text-sm leading-relaxed text-muted-foreground"
          >
            I'm Wesam, a front-end developer crafting clean, user-centered
            interfaces with React and Next.js that drive results and elevate
            products.
          </motion.p>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.8, duration: 0.5 }}
            className="relative min-w-0 w-full"
          >
            <a href="#work" className="btn-primary-sage">
              View My Work
            </a>
            <a href="#contact" className="btn-outline-sage">
              Let's Work Together
            </a>
          </motion.div>
        </div>
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7 }}
          className="relative"
        >
          <div className="absolute -top-6 right-0 hidden gap-6 text-[0.5625rem] font-medium tracking-[0.22em] uppercase text-muted-foreground md:flex">
            <span>Code → Design</span>
            <span>Human × Impact</span>
          </div>
          <div className="overflow-hidden rounded-sm border border-border">
            <img
              src={portrait}
              alt="Portrait of Wesam, front-end developer"
              width={768}
              height={900}
              className="h-full w-full object-cover"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
function Projects() {
  return (
    <section id="work" className="mx-auto max-w-6xl px-6 py-16 md:py-20">
      <div className="mb-10 flex items-end justify-between gap-6">
        <div>
          <p className="section-label mb-3">Selected Work</p>
          <h2 className="heading-serif text-3xl md:text-4xl">
            Featured Projects
          </h2>
        </div>
      </div>
      <div className="grid gap-6 md:grid-cols-3">
        {projects.map((project, i) => (
          <motion.a
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: i * 0.15 }}
            href={project.link}
            key={project.title}
            target="_blank"
            rel="noopener noreferrer"
          >
            <article className="card-soft group overflow-hidden">
              <div className="relative overflow-hidden">
                <img
                  src={project.image}
                  alt={`${project.title} interface preview`}
                  width={800}
                  height={560}
                  loading="lazy"
                  className="aspect-[10/7] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <span className="absolute top-3 left-3 rounded-sm bg-background/85 px-2 py-1 text-[0.625rem] font-semibold tracking-[0.18em] text-muted-foreground backdrop-blur-sm">
                  {project.index}
                </span>
              </div>
              <div className="p-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-[0.8125rem] font-semibold tracking-[0.12em] uppercase">
                      {project.title}
                    </h3>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {project.tagline}
                    </p>
                  </div>
                  <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground transition-colors group-hover:text-primary" />
                </div>
                <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
                  {project.description}
                </p>
                <ul
                  className="mt-4 flex flex-wrap gap-1.5"
                  aria-label="Tech stack"
                >
                  {project.stack.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-sm bg-secondary px-2 py-1 text-[0.625rem] font-medium tracking-wide text-secondary-foreground"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          </motion.a>
        ))}
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-6xl px-6 py-16 md:py-20">
      <div className="grid gap-10 md:grid-cols-[240px_1fr]">
        <div>
          <p className="section-label mb-3">What I Work With</p>
          <h2 className="heading-serif text-3xl md:text-4xl">Skills</h2>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            A modern front-end toolkit for building fast, maintainable and
            beautiful web applications.
          </p>
        </div>
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {skills.map((skill) => (
            <li
              key={skill}
              className="card-soft flex items-center justify-center px-4 py-5 text-center text-xs font-semibold tracking-[0.08em] uppercase transition-colors hover:border-primary"
            >
              {skill}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

// Add this helper component just above your Stats function
function Counter({ value }: { value: string | number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  // Strip non-numeric characters (like '+' or '%') to find the target number
  const numericTarget = parseInt(value.toString().replace(/[^0-9]/g, ""), 10);
  const suffix = value.toString().replace(/[0-9]/g, ""); // Extract '+' or '%'

  useEffect(() => {
    if (inView) {
      const controls = animate(0, numericTarget, {
        duration: 2,
        ease: "easeOut",
        onUpdate(val) {
          if (ref.current) {
            ref.current.textContent = Math.round(val) + suffix;
          }
        },
      });
      return () => controls.stop();
    }
  }, [inView, numericTarget, suffix]);

  return <span ref={ref}>0{suffix}</span>;
}

function Stats() {
  return (
    <section className="border-y border-border bg-sage-soft/60">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-y-10 px-6 py-14 md:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="flex flex-col items-center text-center"
          >
            <p className="heading-serif mt-4 text-4xl">
              <Counter value={stat.value} />
            </p>
            <p className="mt-2 text-xs text-muted-foreground">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Process() {
  const container: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.2 },
    },
  };

  const item: Variants = {
    hidden: { opacity: 0, x: -30 },
    show: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  return (
    <section id="process" className="mx-auto max-w-6xl px-6 py-16 md:py-20">
      <p className="section-label mb-3">My Process</p>
      <h2 className="heading-serif mb-14 text-3xl md:text-4xl">How I Work</h2>

      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-50px" }}
        className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4"
      >
        {process.map((step, i) => (
          <motion.div variants={item} key={step.title} className="relative">
            <div className="flex items-center gap-4">
              <span className="text-[0.6875rem] font-semibold tracking-[0.18em] text-muted-foreground">
                {step.step}
              </span>
              <span className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-card">
                <step.icon
                  className="h-4.5 w-4.5 text-primary"
                  strokeWidth={1.75}
                />
              </span>
              {i < process.length - 1 && (
                <span className="hidden h-px flex-1 border-t-2 border-dashed border-border lg:block" />
              )}
            </div>
            <h3 className="heading-serif mt-5 text-lg">{step.title}</h3>
            <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
              {step.text}
            </p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="border-t border-border bg-sage-soft/60">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-16 md:grid-cols-2 md:py-20">
        <div>
          <p className="section-label mb-3">Let's Create Something Great</p>
          <h2 className="heading-serif text-3xl leading-snug md:text-4xl">
            Have a project in mind?
            <br />
            I'd love to hear about it.
          </h2>
          <a
            href="mailto:wesamha393@gmail.com"
            className="btn-primary-sage mt-8"
          >
            Let's Talk <ArrowRight className="h-3.5 w-3.5" />
          </a>
        </div>
        <ul className="space-y-6">
          {[
            {
              icon: Mail,
              label: "Email",
              value: "wesamha393@gmail.com",
              href: "mailto:wesamha393@gmail.com",
            },
            {
              icon: Phone,
              label: "Phone",
              value: "+963 949 630 046",
              href: "tel:+963949630046",
            },
            {
              icon: WhatsAppIcon,
              label: "WhatsApp",
              value: "+963949630046",
              href: "https://wa.me/963949630046",
            },
            { icon: MapPin, label: "Location", value: "As-Suwayda, Syria" },
          ].map((item) => (
            <li key={item.label} className="flex items-center gap-4">
              <span className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-card">
                <item.icon
                  className="h-4 w-4 text-primary"
                  strokeWidth={1.75}
                />
              </span>
              <div>
                <p className="text-[0.6875rem] font-semibold tracking-[0.18em] uppercase text-muted-foreground">
                  {item.label}
                </p>
                {item.href ? (
                  <a
                    href={item.href}
                    className="text-sm font-medium transition-colors hover:text-primary"
                  >
                    {item.value}
                  </a>
                ) : (
                  <p className="text-sm font-medium">{item.value}</p>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-4 max-w-xs text-xs leading-relaxed text-muted-foreground">
              Front-end developer building clean, performant interfaces with
              React, Next.js and TypeScript.
            </p>
          </div>
          <nav aria-label="Footer navigation">
            <p className="section-label mb-4">Navigation</p>
            <ul className="space-y-2.5">
              {navLinks.map((link) => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase()}`}
                    className="text-xs text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <p className="section-label mb-4">Follow</p>
            <ul className="flex gap-3">
              {[
                {
                  icon: GitHubIcon,
                  label: "GitHub",
                  href: "https://github.com/Wesam-Harb",
                },
                {
                  icon: LinkedInIcon,
                  label: "LinkedIn",
                  href: "https://www.linkedin.com/in/wesam-harb-30333129wh",
                },
              ].map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="flex h-9 w-9 items-center justify-center rounded-sm border border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary"
                  >
                    <social.icon className="h-4 w-4" strokeWidth={1.75} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default function Index() {
  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <Header />
      <main>
        <Hero />
        <Projects />
        <Skills />
        <Stats />
        <Process />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
