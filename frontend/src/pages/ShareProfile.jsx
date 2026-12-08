import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import API, { getStoredUser, getStoredResumeId } from "../api";
import {
  ArrowLeft,
  Copy,
  Check,
  Share2,
  Globe,
  UserRound,
  GraduationCap,
  Code2,
  BriefcaseBusiness,
  ShieldCheck,
  Eye,
  Sparkles,
} from "lucide-react";

export default function ShareProfile() {
  const [copied, setCopied] = useState(false);
  const [isPublic, setIsPublic] = useState(true);
  const [resume, setResume] = useState(null);

  useEffect(() => {
    async function loadProfile() {
      try {
        const user = getStoredUser();
        const storedId = getStoredResumeId();
        const endpoint = storedId
          ? `/resume/${storedId}`
          : `/resume/latest${user?.id ? `?user_id=${user.id}` : ""}`;
        const { data } = await API.get(endpoint);
        if (data?.resume) {
          setResume(data.resume);
          setIsPublic(Boolean(data.resume.is_public));
          localStorage.setItem("recai_resume_id", String(data.resume.id));
        }
      } catch {
        setResume(null);
      }
    }
    loadProfile();
  }, []);

  const resumeData = resume?.resume_data || null;
  const profileUrl = `${window.location.origin}/public-profile/${
    resume?.id || "demo-user"
  }`;

  async function toggleVisibility() {
    const nextValue = !isPublic;
    setIsPublic(nextValue);

    if (resume?.id) {
      try {
        await API.put(`/profile/visibility/${resume.id}`, {
          is_public: nextValue,
        });
      } catch {
        setIsPublic(!nextValue);
      }
    }
  }

  async function copyProfileLink() {
    try {
      await navigator.clipboard.writeText(profileUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt("Copy your profile link:", profileUrl);
    }
  }

  return (
    <div className="min-h-screen bg-[#090b0a] text-white">
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-40 right-0 h-96 w-96 rounded-full bg-lime-400/10 blur-[130px]" />
        <div className="absolute bottom-0 left-0 h-96 w-96 rounded-full bg-violet-500/10 blur-[130px]" />
      </div>

      {/* Header */}
      <header className="relative z-10 border-b border-white/10 bg-[#090b0a]/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5">
          <Link to="/dashboard" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-lime-300 text-black">
              <Sparkles size={21} />
            </div>
            <div>
              <h1 className="text-xl font-bold">
                RECA<span className="text-lime-300">_AI</span>
              </h1>
              <p className="text-[10px] tracking-[3px] text-gray-500">
                NEBULA EXPERIENCE
              </p>
            </div>
          </Link>

          <Link
            to="/dashboard"
            className="flex items-center gap-2 rounded-xl border border-white/10 px-4 py-2.5 text-sm text-gray-300 transition hover:border-lime-300/50 hover:text-lime-300"
          >
            <ArrowLeft size={16} />
            Dashboard
          </Link>
        </div>
      </header>

      <main className="relative z-10 mx-auto max-w-7xl px-5 py-10">
        {/* Page heading */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10"
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-lime-300/20 bg-lime-300/5 px-4 py-2 text-xs text-lime-300">
            <Share2 size={14} />
            DIGITAL IDENTITY
          </div>

          <h2 className="text-3xl font-bold md:text-5xl">
            Your profile.
            <span className="text-lime-300"> One link away.</span>
          </h2>

          <p className="mt-4 max-w-2xl text-sm leading-7 text-gray-400 md:text-base">
            Create a professional digital resume profile that can be shared
            with recruiters, hiring managers, and professional connections.
          </p>
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          {/* Sharing controls */}
          <motion.section
            initial={{ opacity: 0, x: -15 }}
            animate={{ opacity: 1, x: 0 }}
            className="h-fit rounded-3xl border border-white/10 bg-[#111512] p-6 md:p-8"
          >
            <div className="mb-7 flex items-center gap-3">
              <div className="rounded-xl bg-lime-300/10 p-3 text-lime-300">
                <Share2 size={21} />
              </div>
              <div>
                <h3 className="font-semibold">Sharing settings</h3>
                <p className="text-xs text-gray-500">
                  Manage your profile visibility
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#090d0a] p-5">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="rounded-xl bg-lime-300/10 p-3 text-lime-300">
                    <Globe size={20} />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold">Public profile</h4>
                    <p className="mt-1 text-xs text-gray-500">
                      Allow others to view your profile
                    </p>
                  </div>
                </div>

                <button
                  onClick={toggleVisibility}
                  aria-label="Toggle public profile"
                  aria-pressed={isPublic}
                  className={`relative h-7 w-12 rounded-full transition ${
                    isPublic ? "bg-lime-300" : "bg-gray-700"
                  }`}
                >
                  <span
                    className={`absolute top-1 h-5 w-5 rounded-full bg-black transition-all ${
                      isPublic ? "left-6" : "left-1"
                    }`}
                  />
                </button>
              </div>
            </div>

            <div className="mt-5">
              <label className="mb-3 block text-sm font-medium text-gray-300">
                Your profile link
              </label>

              <div className="break-all rounded-xl border border-white/10 bg-[#090d0a] p-4 text-xs leading-6 text-gray-400">
                {profileUrl}
              </div>

              <button
                onClick={copyProfileLink}
                disabled={!isPublic}
                className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-lime-300 py-3.5 font-semibold text-black transition hover:bg-lime-200 disabled:cursor-not-allowed disabled:opacity-40"
              >
                {copied ? <Check size={18} /> : <Copy size={18} />}
                {copied ? "Link copied" : "Copy profile link"}
              </button>
            </div>

            <div className="mt-6 rounded-2xl border border-violet-400/20 bg-violet-400/5 p-4">
              <div className="flex gap-3">
                <ShieldCheck
                  size={19}
                  className="mt-0.5 shrink-0 text-violet-300"
                />
                <div>
                  <h4 className="text-sm font-semibold text-violet-200">
                    Privacy reminder
                  </h4>
                  <p className="mt-2 text-xs leading-6 text-gray-400">
                    Only share information you are comfortable making
                    available to recruiters. Visibility changes are saved
                    directly to your backend profile.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between text-xs text-gray-500">
              <span>Profile visibility</span>
              <span className={isPublic ? "text-lime-300" : "text-amber-300"}>
                {isPublic ? "Public preview enabled" : "Private preview"}
              </span>
            </div>
          </motion.section>

          {/* Profile preview */}
          <motion.section
            initial={{ opacity: 0, x: 15 }}
            animate={{ opacity: 1, x: 0 }}
            className="rounded-3xl border border-white/10 bg-[#111512] p-6 md:p-8"
          >
            <div className="mb-7 flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold">Public profile preview</h3>
                <p className="mt-1 text-xs text-gray-500">
                  {resume
                    ? "Live candidate information"
                    : "Example candidate information"}
                </p>
              </div>
              <span className="flex items-center gap-2 rounded-full border border-lime-300/20 bg-lime-300/5 px-3 py-2 text-xs text-lime-300">
                <Eye size={14} />
                Preview
              </span>
            </div>

            {!isPublic ? (
              <div className="flex min-h-[500px] flex-col items-center justify-center rounded-2xl border border-dashed border-white/10 text-center">
                <ShieldCheck size={40} className="mb-4 text-gray-500" />
                <h4 className="text-lg font-semibold">Private preview</h4>
                <p className="mt-2 max-w-xs text-sm text-gray-500">
                  Turn on public profile visibility to see the shareable
                  profile preview.
                </p>
              </div>
            ) : (
              <div className="space-y-5">
                {/* Profile card */}
                <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#090d0a]">
                  <div className="h-28 bg-gradient-to-r from-lime-300/30 via-violet-500/20 to-transparent" />

                  <div className="px-6 pb-6">
                    <div className="-mt-10 flex h-20 w-20 items-center justify-center rounded-2xl border-4 border-[#090d0a] bg-[#1a2419] text-lime-300">
                      <UserRound size={35} />
                    </div>

                    <h4 className="mt-4 text-2xl font-bold">
                      {resumeData?.full_name || "Candidate Name"}
                    </h4>
                    <p className="mt-1 text-sm text-lime-300">
                      Software Developer | AI Enthusiast
                    </p>
                    <p className="mt-3 text-sm leading-6 text-gray-400">
                      {resumeData?.professional_summary ||
                        "Add your professional summary here. Your verified profile information will appear after backend integration."}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-3">
                      <span className="flex items-center gap-2 rounded-lg border border-white/10 px-3 py-2 text-xs text-gray-400">
                        <Globe size={14} />
                        {resumeData?.email || "Location"}
                      </span>
                      <span className="flex items-center gap-2 rounded-lg border border-white/10 px-3 py-2 text-xs text-gray-400">
                        <GraduationCap size={14} />
                        {resumeData?.education?.[0]?.degree || "Education"}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Education */}
                <div className="rounded-2xl border border-white/10 bg-[#090d0a] p-5">
                  <h5 className="mb-4 flex items-center gap-2 font-semibold">
                    <GraduationCap size={18} className="text-lime-300" />
                    Education
                  </h5>
                  {resumeData?.education?.length > 0 ? (
                    <div className="space-y-2">
                      {resumeData.education.map((edu, idx) => (
                        <div key={idx}>
                          <p className="text-sm font-medium text-gray-300">
                            {edu.degree}
                          </p>
                          <p className="mt-0.5 text-xs text-gray-500">
                            {edu.institution}
                            {edu.graduation_year
                              ? ` · ${edu.graduation_year}`
                              : ""}
                          </p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <>
                      <p className="text-sm font-medium text-gray-300">
                        Education details
                      </p>
                      <p className="mt-1 text-xs text-gray-500">
                        Your uploaded resume information will appear here.
                      </p>
                    </>
                  )}
                </div>

                {/* Skills */}
                <div className="rounded-2xl border border-white/10 bg-[#090d0a] p-5">
                  <h5 className="mb-4 flex items-center gap-2 font-semibold">
                    <Code2 size={18} className="text-lime-300" />
                    Skills
                  </h5>
                  <div className="flex flex-wrap gap-2">
                    {(resumeData?.skills?.length > 0
                      ? resumeData.skills
                      : ["Your skill 1", "Your skill 2", "Your skill 3"]
                    ).map((skill) => (
                      <span
                        key={skill}
                        className="rounded-lg border border-lime-300/20 bg-lime-300/5 px-3 py-2 text-xs text-lime-200"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Projects */}
                <div className="rounded-2xl border border-white/10 bg-[#090d0a] p-5">
                  <h5 className="mb-4 flex items-center gap-2 font-semibold">
                    <BriefcaseBusiness size={18} className="text-lime-300" />
                    Projects & Experience
                  </h5>
                  {resumeData?.projects?.length > 0 ? (
                    <div className="space-y-3">
                      {resumeData.projects.map((proj, idx) => (
                        <div key={idx}>
                          <p className="text-sm font-medium text-gray-200">
                            {proj.name}
                          </p>
                          <p className="mt-1 text-xs leading-5 text-gray-400">
                            {proj.description}
                          </p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-sm leading-6 text-gray-400">
                      Your projects, internships, achievements, and professional
                      experience will be displayed here once your resume data is
                      connected.
                    </p>
                  )}
                </div>

                {/* Social links */}
                <div className="flex flex-wrap gap-3">
                  <span className="rounded-lg border border-white/10 px-4 py-3 text-xs text-gray-400">
                    GitHub profile
                  </span>
                  <span className="rounded-lg border border-white/10 px-4 py-3 text-xs text-gray-400">
                    LinkedIn profile
                  </span>
                </div>

                <p className="text-center text-xs text-gray-600">
                  Built with RECA_AI · Your Resume. Your Digital Identity.
                </p>
              </div>
            )}
          </motion.section>
        </div>
      </main>
    </div>
  );
}