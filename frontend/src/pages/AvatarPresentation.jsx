import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import API, { getStoredUser, getStoredResumeId } from "../api";
import {
  ArrowLeft,
  Sparkles,
  Play,
  Pause,
  Mic2,
  Languages,
  UserRound,
  Settings2,
  MessageSquare,
  BriefcaseBusiness,
  GraduationCap,
  Code2,
  Volume2,
  CircleCheck,
  MonitorPlay,
  RotateCcw,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const DEFAULT_SCRIPT =
  "Hello! Welcome to my professional profile. I am passionate about technology, software development, and creating meaningful digital experiences. This is where I share my skills, projects, education, and professional journey.";

function AvatarPresentation() {
  const [preferences, setPreferences] = useState(null);
  const [isPreviewing, setIsPreviewing] = useState(false);
  const [script, setScript] = useState(DEFAULT_SCRIPT);

  useEffect(() => {
    const user = getStoredUser();

    async function loadAvatarData() {
      let activePrefs = null;

      try {
        const { data } = await API.get(`/avatar/preferences/${user?.id || 1}`);
        if (data?.preferences) {
          activePrefs = data.preferences;
          setPreferences(data.preferences);
          if (data.preferences.script) {
            setScript(data.preferences.script);
            return;
          }
        }
      } catch {
        try {
          const saved = localStorage.getItem("recai_avatar_preferences");
          if (saved) {
            activePrefs = JSON.parse(saved);
            setPreferences(activePrefs);
          }
        } catch {
          setPreferences(null);
        }
      }

      try {
        let resumeId = getStoredResumeId();
        if (!resumeId) {
          const latest = await API.get(
            `/resume/latest${user?.id ? `?user_id=${user.id}` : ""}`
          );
          resumeId = latest.data?.resume?.id;
          if (resumeId) {
            localStorage.setItem("recai_resume_id", String(resumeId));
          }
        }

        if (resumeId) {
          const { data } = await API.post(
            `/avatar/generate-script/${resumeId}`,
            {
              language: activePrefs?.language || "English",
              voice: activePrefs?.voice || "professional",
            }
          );
          if (data?.script) {
            setScript(data.script);
          }
        }
      } catch {
        // Keep default script if no resume exists yet
      }
    }

    loadAvatarData();

    return () => {
      if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  async function togglePreview() {
    const nextState = !isPreviewing;
    setIsPreviewing(nextState);

    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      if (nextState && script.trim()) {
        const utterance = new SpeechSynthesisUtterance(script);
        utterance.onend = () => setIsPreviewing(false);
        window.speechSynthesis.speak(utterance);
      }
    }

    if (nextState) {
      const user = getStoredUser();
      try {
        await API.post("/avatar/preferences", {
          user_id: user?.id || 1,
          avatar: preferences?.avatar || "neutral",
          language: preferences?.language || "English",
          voice: preferences?.voice || "professional",
          script,
        });
      } catch {
        // Ignore save error during preview
      }
    }
  }

  function resetScript() {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setScript(DEFAULT_SCRIPT);
    setIsPreviewing(false);
  }

  return (
    <div className="min-h-screen bg-[#090b0a] text-white">
      {/* Header */}
      <header className="sticky top-0 z-30 flex h-[76px] items-center justify-between border-b border-white/[0.07] bg-[#090b0a]/90 px-5 backdrop-blur-xl md:px-9">
        <Link to="/dashboard" className="flex items-center gap-2 text-sm text-[#a3e635]">
          <ArrowLeft size={18} />
          Back to Dashboard
        </Link>

        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#a3e635] text-black">
            <Sparkles size={17} />
          </div>
          <span className="font-bold">
            RECA<span className="text-[#a3e635]">_AI</span>
          </span>
        </div>

        <Link
          to="/avatar-setup"
          className="flex items-center gap-2 rounded-xl border border-white/10 px-3 py-2 text-xs text-[#b5ff65] hover:bg-white/[0.05]"
        >
          <Settings2 size={15} />
          <span className="hidden sm:inline">Avatar Settings</span>
        </Link>
      </header>

      <main className="mx-auto max-w-[1400px] space-y-8 p-5 md:p-9">
        {/* Heading */}
        <section>
          <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#b5ff65]">
            <Sparkles size={15} />
            AI-powered professional identity
          </div>

          <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">
            Your AI Avatar <span className="text-[#a3e635]">Presentation</span>
          </h1>

          <p className="mt-3 max-w-2xl text-sm leading-7 text-[#929991]">
            Create a personalized introduction and preview how your digital
            career identity will be presented to recruiters.
          </p>
        </section>

        {/* Main layout */}
        <section className="grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
          {/* Avatar stage */}
          <div className="overflow-hidden rounded-3xl border border-white/[0.08] bg-[#111512]">
            <div className="flex items-center justify-between border-b border-white/[0.07] px-5 py-4">
              <div className="flex items-center gap-2">
                <MonitorPlay size={17} className="text-[#a3e635]" />
                <span className="text-sm font-semibold">Avatar Studio</span>
              </div>
              <span className="rounded-full border border-orange-400/20 bg-orange-400/10 px-3 py-1 text-[10px] text-orange-300">
                Demo preview
              </span>
            </div>

            <div className="relative flex min-h-[420px] items-center justify-center overflow-hidden bg-gradient-to-br from-[#151e13] via-[#111512] to-[#17112b] p-8">
              <div className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#a3e635]/10 blur-[90px]" />

              <div className="absolute left-6 top-6 flex items-center gap-2 rounded-lg border border-white/10 bg-black/20 px-3 py-2 text-[10px] text-[#a5ada3]">
                <span className="h-2 w-2 rounded-full bg-[#a3e635]" />
                PRESENTATION SPACE
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={isPreviewing ? "playing" : "idle"}
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.35 }}
                  className="relative z-10 flex flex-col items-center text-center"
                >
                  <motion.div
                    animate={
                      isPreviewing
                        ? { y: [0, -8, 0], scale: [1, 1.025, 1] }
                        : { y: 0, scale: 1 }
                    }
                    transition={{
                      duration: 2,
                      repeat: isPreviewing ? Infinity : 0,
                    }}
                    className="flex h-44 w-44 items-center justify-center rounded-full border border-[#a3e635]/30 bg-gradient-to-br from-[#a3e635]/20 to-violet-500/20 shadow-[0_0_65px_rgba(163,230,53,0.12)]"
                  >
                    <div className="flex h-36 w-36 items-center justify-center rounded-full border border-white/10 bg-[#151b15]">
                      <UserRound size={82} className="text-[#b5ff65]" />
                    </div>
                  </motion.div>

                  <h2 className="mt-7 text-xl font-semibold">
                    Your Digital Identity
                  </h2>

                  <p className="mt-2 text-xs text-[#929991]">
                    {preferences?.avatar || "Avatar not selected"}
                  </p>

                  <div className="mt-4 flex items-center gap-2 rounded-full border border-[#a3e635]/20 bg-[#a3e635]/10 px-4 py-2 text-[11px] text-[#b5ff65]">
                    <Sparkles size={13} />
                    {isPreviewing ? "Visual preview active" : "Ready for preview"}
                  </div>
                </motion.div>
              </AnimatePresence>

              <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between">
                <span className="text-[10px] text-[#737b72]">
                  Avatar rendering: Coming with AI integration
                </span>
                <span className="text-[10px] text-[#737b72]">
                  NEBULA Studio
                </span>
              </div>
            </div>

            {/* Controls */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.07] p-5">
              <div>
                <p className="text-sm font-medium text-white">
                  Presentation controls
                </p>
                <p className="mt-1 text-xs text-[#777f76]">
                  Visual animation only · No audio generated
                </p>
              </div>

              <button
                onClick={togglePreview}
                className="flex items-center gap-2 rounded-xl bg-[#a3e635] px-5 py-3 text-sm font-bold text-[#11150d] transition hover:bg-[#b5ff65]"
              >
                {isPreviewing ? <Pause size={17} /> : <Play size={17} />}
                {isPreviewing ? "Stop Preview" : "Start Preview"}
              </button>
            </div>
          </div>

          {/* Right settings */}
          <div className="space-y-6">
            {/* Preferences */}
            <div className="rounded-2xl border border-white/[0.08] bg-[#111512] p-6">
              <h3 className="font-semibold">Presentation Settings</h3>
              <p className="mt-1 text-xs text-[#777f76]">
                Your saved avatar preferences
              </p>

              <div className="mt-5 space-y-3">
                <div className="flex items-center gap-3 rounded-xl bg-white/[0.035] p-4">
                  <UserRound size={19} className="text-[#b5ff65]" />
                  <div>
                    <p className="text-[10px] text-[#777f76]">Avatar style</p>
                    <p className="mt-1 text-sm text-white">
                      {preferences?.avatar || "Not selected"}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 rounded-xl bg-white/[0.035] p-4">
                  <Languages size={19} className="text-violet-300" />
                  <div>
                    <p className="text-[10px] text-[#777f76]">Language</p>
                    <p className="mt-1 text-sm text-white">
                      {preferences?.language || "Not selected"}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 rounded-xl bg-white/[0.035] p-4">
                  <Mic2 size={19} className="text-sky-300" />
                  <div>
                    <p className="text-[10px] text-[#777f76]">Voice style</p>
                    <p className="mt-1 text-sm text-white">
                      {preferences?.voice || "Not selected"}
                    </p>
                  </div>
                </div>
              </div>

              <Link
                to="/avatar-setup"
                className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl border border-white/10 py-3 text-xs font-semibold text-[#b5ff65] hover:bg-white/[0.04]"
              >
                <Settings2 size={15} />
                Change Avatar Settings
              </Link>
            </div>

            {/* Script editor */}
            <div className="rounded-2xl border border-white/[0.08] bg-[#111512] p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold">Introduction Script</h3>
                  <p className="mt-1 text-xs text-[#777f76]">
                    Edit the text your future avatar will present
                  </p>
                </div>
                <MessageSquare size={19} className="text-[#b5ff65]" />
              </div>

              <textarea
                value={script}
                onChange={(event) => {
                  setScript(event.target.value);
                  setIsPreviewing(false);
                }}
                rows={7}
                maxLength={1500}
                placeholder="Write your professional introduction..."
                className="mt-5 w-full resize-none rounded-xl border border-white/[0.08] bg-[#090b0a] p-4 text-sm leading-7 text-[#e5e9e2] outline-none transition placeholder:text-[#5e665d] focus:border-[#a3e635]/50"
              />

              <div className="mt-3 flex items-center justify-between">
                <span className="text-[10px] text-[#737b72]">
                  {script.length}/1500 characters
                </span>

                <button
                  onClick={resetScript}
                  className="flex items-center gap-1.5 text-xs text-[#929991] hover:text-white"
                >
                  <RotateCcw size={13} /> Reset
                </button>
              </div>

              <div className="mt-4 rounded-xl border border-orange-400/15 bg-orange-400/[0.05] p-3">
                <p className="text-xs leading-5 text-orange-200/80">
                  Review your introduction and replace the sample text with
                  accurate information from your resume. AI narration will
                  be integrated later.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Highlights */}
        <section>
          <div className="mb-5">
            <h2 className="text-xl font-semibold">Presentation Structure</h2>
            <p className="mt-1 text-sm text-[#858d83]">
              Your professional story will be organized into these sections.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {[
              {
                icon: UserRound,
                title: "Introduction",
                text: "Professional summary",
              },
              {
                icon: GraduationCap,
                title: "Education",
                text: "Academic background",
              },
              {
                icon: Code2,
                title: "Skills",
                text: "Technical expertise",
              },
              {
                icon: BriefcaseBusiness,
                title: "Experience",
                text: "Projects and internships",
              },
            ].map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-white/[0.07] bg-[#111512] p-5"
                >
                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-[#a3e635]/10 text-[#b5ff65]">
                    <Icon size={20} />
                  </div>
                  <h3 className="text-sm font-semibold">{item.title}</h3>
                  <p className="mt-1 text-xs text-[#858d83]">{item.text}</p>
                  <div className="mt-4 flex items-center gap-2 text-[10px] text-[#b5ff65]">
                    <CircleCheck size={13} />
                    Planned section
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Future integration note */}
        <section className="rounded-2xl border border-violet-400/20 bg-violet-400/[0.05] p-5">
          <div className="flex items-start gap-3">
            <Volume2 size={20} className="mt-1 text-violet-300" />
            <div>
              <h3 className="text-sm font-semibold text-white">
                AI Video & Voice Integration
              </h3>
              <p className="mt-2 text-xs leading-6 text-[#9a9ba8]">
                This milestone provides the presentation interface and visual
                demo. Realistic avatar rendering, text-to-speech, multilingual
                narration, and video generation will be connected through the
                backend in a later integration milestone.
              </p>
            </div>
          </div>
        </section>

        <footer className="border-t border-white/[0.07] py-6 text-center text-xs text-[#626a61]">
          RECA_AI · Your Resume. Your Digital Identity.
        </footer>
      </main>
    </div>
  );
}

export default AvatarPresentation;