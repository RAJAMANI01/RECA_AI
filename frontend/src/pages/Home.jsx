
import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Sparkles,
  BrainCircuit,
  Video,
  MessageCircle,
  FileText,
  ShieldCheck,
  Globe2,
  Zap,
  Menu,
  X,
  Upload,
  UserRound,
  Mic,
  CheckCircle2,
  Play,
  ChevronRight,
  Fingerprint,
} from "lucide-react";

const features = [
  {
    icon: BrainCircuit,
    title: "AI Career Twin",
    description:
      "Create an intelligent digital version of your professional profile that understands your skills, experience, and career journey.",
    color: "text-lime-300",
  },
  {
    icon: Video,
    title: "AI Avatar Presentation",
    description:
      "Present your professional identity through a customizable AI avatar with natural-looking video and narration.",
    color: "text-violet-300",
  },
  {
    icon: MessageCircle,
    title: "Interactive Recruiter Chat",
    description:
      "Let recruiters ask questions and receive relevant answers based on the information in your resume.",
    color: "text-cyan-300",
  },
  {
    icon: Globe2,
    title: "Multilingual Experience",
    description:
      "Present your professional profile in multiple languages and make your resume accessible to more people.",
    color: "text-orange-300",
  },
  {
    icon: FileText,
    title: "Smart Resume Analysis",
    description:
      "Transform your existing resume into a structured and visually engaging professional profile.",
    color: "text-pink-300",
  },
  {
    icon: ShieldCheck,
    title: "Evidence-Based Answers",
    description:
      "Keep your professional information grounded in your resume without inventing qualifications or experience.",
    color: "text-emerald-300",
  },
];

const steps = [
  {
    number: "01",
    icon: Upload,
    title: "Upload your resume",
    description:
      "Upload your existing PDF or DOCX resume to begin creating your digital identity.",
  },
  {
    number: "02",
    icon: UserRound,
    title: "Customize your avatar",
    description:
      "Choose your preferred avatar, language, and voice for your professional presentation.",
  },
  {
    number: "03",
    icon: BrainCircuit,
    title: "Build your Career Twin",
    description:
      "Turn your resume information into an interactive and structured professional profile.",
  },
  {
    number: "04",
    icon: Mic,
    title: "Share your identity",
    description:
      "Present your profile and let recruiters explore your skills through an interactive experience.",
  },
];

function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen overflow-hidden bg-[#090b0a] text-white">
      {/* Background effects */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-lime-400/10 blur-[130px]" />
        <div className="absolute -right-40 top-96 h-96 w-96 rounded-full bg-violet-500/10 blur-[130px]" />
        <div className="absolute bottom-0 left-1/2 h-72 w-96 -translate-x-1/2 rounded-full bg-lime-400/5 blur-[120px]" />
      </div>

      {/* Navbar */}
      <header className="relative z-50 border-b border-white/[0.07] bg-[#090b0a]/80 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-10">
          <Link to="/" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-lime-300 text-black">
              <Fingerprint size={23} strokeWidth={2.5} />
            </div>

            <div>
              <h1 className="text-xl font-black tracking-wide">
                RECA<span className="text-lime-300">_AI</span>
              </h1>
              <p className="text-[9px] tracking-[0.25em] text-gray-500">
                YOUR DIGITAL IDENTITY
              </p>
            </div>
          </Link>

          {/* Desktop navigation */}
          <div className="hidden items-center gap-9 md:flex">
            <a
              href="#features"
              className="text-sm text-gray-400 transition hover:text-lime-300"
            >
              Features
            </a>
            <a
              href="#how-it-works"
              className="text-sm text-gray-400 transition hover:text-lime-300"
            >
              How it works
            </a>
            <a
              href="#about"
              className="text-sm text-gray-400 transition hover:text-lime-300"
            >
              About
            </a>
          </div>

          <div className="hidden items-center gap-5 md:flex">
            <Link
              to="/login"
              className="text-sm font-medium text-gray-300 transition hover:text-white"
            >
              Log in
            </Link>

            <Link
              to="/register"
              className="flex items-center gap-2 rounded-full bg-lime-300 px-5 py-2.5 text-sm font-bold text-black transition hover:bg-lime-200"
            >
              Get Started
              <ArrowRight size={16} />
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="rounded-lg border border-white/10 p-2 text-white md:hidden"
            aria-label="Toggle navigation menu"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </nav>

        {/* Mobile navigation */}
        {menuOpen && (
          <div className="border-t border-white/10 bg-[#101310] px-6 py-6 md:hidden">
            <div className="flex flex-col gap-5">
              <a
                href="#features"
                onClick={() => setMenuOpen(false)}
                className="text-sm text-gray-300"
              >
                Features
              </a>
              <a
                href="#how-it-works"
                onClick={() => setMenuOpen(false)}
                className="text-sm text-gray-300"
              >
                How it works
              </a>
              <a
                href="#about"
                onClick={() => setMenuOpen(false)}
                className="text-sm text-gray-300"
              >
                About
              </a>

              <Link
                to="/login"
                onClick={() => setMenuOpen(false)}
                className="text-sm text-gray-300"
              >
                Log in
              </Link>

              <Link
                to="/register"
                onClick={() => setMenuOpen(false)}
                className="rounded-full bg-lime-300 px-5 py-3 text-center text-sm font-bold text-black"
              >
                Get Started
              </Link>
            </div>
          </div>
        )}
      </header>

      <main className="relative z-10">
        {/* Hero section */}
        <section className="mx-auto grid max-w-7xl items-center gap-16 px-6 pb-28 pt-20 lg:grid-cols-2 lg:px-10 lg:pb-36 lg:pt-28">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-lime-300/20 bg-lime-300/[0.07] px-4 py-2">
              <Sparkles size={15} className="text-lime-300" />
              <span className="text-xs font-medium tracking-wide text-lime-200">
                THE FUTURE OF DIGITAL RESUMES
              </span>
            </div>

            <h1 className="max-w-2xl text-5xl font-black leading-[1.12] tracking-tight sm:text-6xl lg:text-7xl">
              Your Resume.
              <br />
              Your{" "}
              <span className="bg-gradient-to-r from-lime-200 via-lime-400 to-emerald-300 bg-clip-text text-transparent">
                Digital
              </span>
              <br />
              Identity.
            </h1>

            <p className="mt-8 max-w-xl text-base leading-8 text-gray-400 sm:text-lg">
              Go beyond traditional resumes. Build an AI-powered professional
              identity with a digital avatar, interactive Career Twin, and
              intelligent recruiter experience.
            </p>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Link
                to="/register"
                className="group flex items-center justify-center gap-3 rounded-full bg-lime-300 px-7 py-4 font-bold text-black transition hover:-translate-y-1 hover:bg-lime-200"
              >
                Create Your Career Twin
                <ArrowRight
                  size={19}
                  className="transition group-hover:translate-x-1"
                />
              </Link>

              <a
                href="#how-it-works"
                className="flex items-center justify-center gap-3 rounded-full border border-white/15 px-7 py-4 font-semibold text-white transition hover:border-lime-300/50 hover:bg-white/[0.04]"
              >
                <Play size={16} className="text-lime-300" />
                Explore How It Works
              </a>
            </div>

            <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-4 text-sm text-gray-500">
              <div className="flex items-center gap-2">
                <CheckCircle2 size={16} className="text-lime-300" />
                AI-powered profile
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 size={16} className="text-lime-300" />
                Interactive experience
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 size={16} className="text-lime-300" />
                Your information, your control
              </div>
            </div>
          </motion.div>

          {/* Hero visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative mx-auto w-full max-w-lg"
          >
            <div className="absolute inset-0 rounded-[40px] bg-lime-300/10 blur-[80px]" />

            <div className="relative overflow-hidden rounded-[32px] border border-white/10 bg-[#111511] p-5 shadow-2xl shadow-black/40 sm:p-7">
              <div className="flex items-center justify-between border-b border-white/10 pb-5">
                <div>
                  <p className="text-xs font-medium tracking-[0.2em] text-gray-500">
                    RECA_AI EXPERIENCE
                  </p>
                  <h3 className="mt-2 text-lg font-bold">
                    Your Career Twin
                  </h3>
                </div>

                <div className="flex items-center gap-2 rounded-full border border-lime-300/20 bg-lime-300/10 px-3 py-1.5">
                  <span className="h-2 w-2 rounded-full bg-lime-300" />
                  <span className="text-xs text-lime-200">AI powered</span>
                </div>
              </div>

              {/* Avatar placeholder */}
              <div className="relative mt-6 flex h-64 items-center justify-center overflow-hidden rounded-2xl border border-white/[0.07] bg-gradient-to-br from-[#202b1d] via-[#151c16] to-[#171321]">
                <div className="absolute h-52 w-52 rounded-full border border-lime-300/10" />
                <div className="absolute h-40 w-40 rounded-full border border-lime-300/15" />
                <div className="absolute h-28 w-28 rounded-full bg-lime-300/10 blur-2xl" />

                <div className="relative flex h-28 w-28 items-center justify-center rounded-full border border-lime-300/30 bg-[#202c1c] shadow-[0_0_50px_rgba(163,230,53,0.12)]">
                  <UserRound size={55} className="text-lime-200" />
                </div>

                <div className="absolute bottom-5 left-5 flex items-center gap-2 rounded-full border border-white/10 bg-black/40 px-3 py-2 backdrop-blur">
                  <Sparkles size={14} className="text-lime-300" />
                  <span className="text-xs text-gray-200">
                    Digital identity preview
                  </span>
                </div>

                <div className="absolute right-5 top-5 rounded-xl border border-white/10 bg-black/40 p-3 backdrop-blur">
                  <BrainCircuit size={21} className="text-lime-300" />
                </div>
              </div>

              <div className="mt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-bold">Professional Profile</p>
                    <p className="mt-1 text-xs text-gray-500">
                      Skills, projects and experience
                    </p>
                  </div>
                  <div className="rounded-lg bg-lime-300/10 p-2">
                    <Fingerprint size={19} className="text-lime-300" />
                  </div>
                </div>

                <div className="mt-5 grid grid-cols-3 gap-3">
                  {[
                    { label: "Skills", value: "Smart" },
                    { label: "Profile", value: "Visual" },
                    { label: "Career Twin", value: "AI" },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="rounded-xl border border-white/[0.07] bg-white/[0.03] p-3"
                    >
                      <p className="text-lg font-bold text-lime-300">
                        {item.value}
                      </p>
                      <p className="mt-1 text-[10px] text-gray-500">
                        {item.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="absolute -bottom-5 -right-4 hidden items-center gap-3 rounded-2xl border border-white/10 bg-[#171c17] p-4 shadow-xl sm:flex">
              <div className="rounded-xl bg-lime-300/10 p-2">
                <MessageCircle size={20} className="text-lime-300" />
              </div>
              <div>
                <p className="text-xs font-bold">Recruiter interaction</p>
                <p className="mt-1 text-[10px] text-gray-500">
                  Ask. Explore. Discover.
                </p>
              </div>
            </div>
          </motion.div>
        </section>

        {/* Features section */}
        <section
          id="features"
          className="border-y border-white/[0.06] bg-[#0d100e]/80 py-24"
        >
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <div className="mx-auto mb-16 max-w-2xl text-center">
              <span className="text-xs font-bold tracking-[0.25em] text-lime-300">
                POWERFUL CAPABILITIES
              </span>

              <h2 className="mt-5 text-3xl font-black tracking-tight sm:text-5xl">
                Not just a resume.
                <br />
                <span className="text-gray-500">
                  A complete career experience.
                </span>
              </h2>

              <p className="mt-6 leading-7 text-gray-400">
                RECA_AI combines intelligent resume analysis, visual
                storytelling, and interactive AI to help you present your
                professional journey.
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {features.map((feature, index) => {
                const Icon = feature.icon;

                return (
                  <motion.div
                    key={feature.title}
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.08 }}
                    className="group rounded-2xl border border-white/[0.07] bg-white/[0.025] p-7 transition duration-300 hover:-translate-y-2 hover:border-lime-300/30 hover:bg-white/[0.045]"
                  >
                    <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] transition group-hover:border-lime-300/20 group-hover:bg-lime-300/10">
                      <Icon size={23} className={feature.color} />
                    </div>

                    <h3 className="text-lg font-bold">{feature.title}</h3>

                    <p className="mt-4 text-sm leading-7 text-gray-400">
                      {feature.description}
                    </p>

                    <div className="mt-6 flex items-center gap-2 text-xs font-semibold text-lime-300 opacity-0 transition group-hover:opacity-100">
                      Discover more
                      <ChevronRight size={15} />
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* How it works */}
        <section
          id="how-it-works"
          className="mx-auto max-w-7xl px-6 py-28 lg:px-10"
        >
          <div className="mb-16 text-center">
            <span className="text-xs font-bold tracking-[0.25em] text-lime-300">
              SIMPLE PROCESS
            </span>

            <h2 className="mt-5 text-3xl font-black sm:text-5xl">
              Four steps to your
              <br />
              <span className="text-lime-300">digital identity.</span>
            </h2>

            <p className="mx-auto mt-6 max-w-xl leading-7 text-gray-400">
              Start with your existing resume and build a more interactive way
              to showcase your professional story.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => {
              const Icon = step.icon;

              return (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="relative rounded-2xl border border-white/[0.08] bg-[#111511] p-6"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-3xl font-black text-white/10">
                      {step.number}
                    </span>

                    <div className="rounded-xl bg-lime-300/10 p-3">
                      <Icon size={22} className="text-lime-300" />
                    </div>
                  </div>

                  <h3 className="mt-8 text-lg font-bold">{step.title}</h3>

                  <p className="mt-4 text-sm leading-7 text-gray-400">
                    {step.description}
                  </p>

                  {index !== steps.length - 1 && (
                    <div className="absolute -right-4 top-1/2 z-10 hidden -translate-y-1/2 text-lime-300/50 lg:block">
                      <ArrowRight size={20} />
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* About / CTA */}
        <section
          id="about"
          className="mx-auto max-w-7xl px-6 pb-28 lg:px-10"
        >
          <div className="relative overflow-hidden rounded-[32px] border border-lime-300/20 bg-gradient-to-br from-[#1c2819] via-[#121812] to-[#171321] px-7 py-16 text-center sm:px-16">
            <div className="pointer-events-none absolute -right-20 -top-32 h-80 w-80 rounded-full bg-lime-300/10 blur-[90px]" />
            <div className="pointer-events-none absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-violet-400/10 blur-[90px]" />

            <div className="relative z-10">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-lime-300/20 bg-lime-300/10">
                <Zap size={27} className="text-lime-300" />
              </div>

              <h2 className="mx-auto mt-7 max-w-3xl text-3xl font-black leading-tight sm:text-5xl">
                Your career deserves more than a PDF.
              </h2>

              <p className="mx-auto mt-6 max-w-xl leading-7 text-gray-400">
                Create a professional digital identity that helps people
                understand your skills, explore your experience, and interact
                with your career story.
              </p>

              <Link
                to="/register"
                className="mt-9 inline-flex items-center gap-3 rounded-full bg-lime-300 px-8 py-4 font-bold text-black transition hover:-translate-y-1 hover:bg-lime-200"
              >
                Start Your Journey
                <ArrowRight size={18} />
              </Link>

              <p className="mt-5 text-xs text-gray-500">
                Your resume. Your story. Your digital identity.
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/[0.07] bg-[#080a08]">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 py-9 sm:flex-row lg:px-10">
          <Link to="/" className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-lime-300 text-black">
              <Fingerprint size={20} />
            </div>

            <span className="font-black tracking-wide">
              RECA<span className="text-lime-300">_AI</span>
            </span>
          </Link>

          <p className="text-center text-xs text-gray-500">
            Your Resume. Your Digital Identity.
          </p>

          <div className="flex gap-6 text-xs text-gray-500">
            <Link to="/login" className="transition hover:text-lime-300">
              Login
            </Link>
            <Link to="/register" className="transition hover:text-lime-300">
              Register
            </Link>
          </div>
        </div>

        <div className="border-t border-white/[0.05] py-5 text-center text-xs text-gray-600">
          © {new Date().getFullYear()} RECA_AI. All rights reserved.
        </div>
      </footer>
    </div>
  );
}

export default Home;
