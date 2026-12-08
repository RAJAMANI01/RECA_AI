import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import API from "../api";
import {
  UserRound,
  GraduationCap,
  Code2,
  BriefcaseBusiness,
  Sparkles,
  ArrowLeft,
  Mail,
  ExternalLink,
  Award,
  Globe,
  Layers,
} from "lucide-react";
import { motion } from "framer-motion";

export default function PublicProfile() {
  const { userId } = useParams();
  const [resumeData, setResumeData] = useState(null);
  const [statusError, setStatusError] = useState("");

  useEffect(() => {
    async function loadPublicProfile() {
      if (!userId || userId === "demo-user") return;
      try {
        const { data } = await API.get(`/public-profile/${userId}`);
        setResumeData(data?.resume_data || null);
        setStatusError("");
      } catch (err) {
        setStatusError(
          err.response?.data?.detail || "Unable to load this public profile."
        );
      }
    }
    loadPublicProfile();
  }, [userId]);

  return (
    <div className="min-h-screen overflow-hidden bg-[#090b0a] px-5 py-10 text-white">
      {/* Background effects */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-40 right-0 h-96 w-96 rounded-full bg-lime-400/10 blur-[130px]" />
        <div className="absolute bottom-0 left-0 h-96 w-96 rounded-full bg-violet-500/10 blur-[130px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-5xl">
        {/* Navbar */}
        <div className="mb-8 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-lime-300 text-black">
              <Sparkles size={21} />
            </div>
            <div>
              <h2 className="text-xl font-bold">
                RECA<span className="text-lime-300">_AI</span>
              </h2>
              <p className="text-[10px] tracking-[3px] text-gray-500">
                DIGITAL IDENTITY
              </p>
            </div>
          </Link>

          <Link
            to="/"
            className="flex items-center gap-2 rounded-xl border border-white/10 px-4 py-2.5 text-sm text-gray-400 transition hover:border-lime-300/40 hover:text-lime-300"
          >
            <ArrowLeft size={16} />
            Home
          </Link>
        </div>

        {/* Profile card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="overflow-hidden rounded-3xl border border-white/10 bg-[#111512]/95 shadow-2xl"
        >
          {/* Cover */}
          <div className="relative h-44 overflow-hidden bg-gradient-to-r from-lime-300/30 via-violet-500/20 to-[#111512]">
            <div className="absolute right-10 top-8 h-32 w-32 rounded-full border border-white/10" />
            <div className="absolute right-20 top-14 h-20 w-20 rounded-full border border-white/10" />

            <div className="absolute bottom-5 left-7 flex items-center gap-2 rounded-full border border-white/10 bg-black/30 px-3 py-1.5 text-xs text-lime-200 backdrop-blur">
              <Globe size={13} />
              Public profile
            </div>
          </div>

          <div className="px-6 pb-9 md:px-10">
            {statusError ? (
              <div className="py-12 text-center">
                <h1 className="text-2xl font-bold text-white">{statusError}</h1>
                <p className="mt-3 text-sm text-gray-400">
                  Profile ID: {userId}
                </p>
              </div>
            ) : (
              <>
                {/* Identity */}
                <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
                  <div>
                    <div className="-mt-14 flex h-28 w-28 items-center justify-center rounded-3xl border-4 border-[#111512] bg-[#1b261c] text-lime-300 shadow-xl">
                      <UserRound size={48} />
                    </div>

                    <h1 className="mt-5 text-3xl font-bold md:text-4xl">
                      {resumeData?.full_name || "Candidate Name"}
                    </h1>

                    <p className="mt-2 text-base font-medium text-lime-300">
                      {resumeData?.education?.[0]?.degree ||
                        "Software Developer | AI Enthusiast"}
                    </p>

                    <p className="mt-3 text-sm text-gray-500">
                      Professional profile ID: {userId}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-3">
                    <span className="flex items-center gap-2 rounded-xl border border-lime-300/20 bg-lime-300/5 px-4 py-3 text-xs text-lime-300">
                      <Award size={15} />
                      Digital Resume
                    </span>
                  </div>
                </div>

                {/* About */}
                <div className="mt-9 border-t border-white/10 pt-7">
                  <h2 className="mb-3 flex items-center gap-2 text-lg font-semibold">
                    <Sparkles size={18} className="text-lime-300" />
                    About Me
                  </h2>

                  <p className="max-w-3xl text-sm leading-7 text-gray-400">
                    {resumeData?.professional_summary ||
                      "Welcome to my professional digital profile. This space showcases my educational background, technical skills, projects, achievements, and professional experience."}
                  </p>
                </div>

                {/* Education, Skills, Projects, Experience */}
                <div className="mt-8 grid gap-5 md:grid-cols-2">
                  <section className="rounded-2xl border border-white/10 bg-[#090d0a] p-6 transition hover:border-lime-300/30">
                    <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-lime-300/10 text-lime-300">
                      <GraduationCap size={22} />
                    </div>

                    <h2 className="text-lg font-semibold">Education</h2>

                    {resumeData?.education?.length > 0 ? (
                      <div className="mt-3 space-y-3">
                        {resumeData.education.map((edu, idx) => (
                          <div key={idx}>
                            <p className="text-sm font-medium text-white">
                              {edu.degree}
                            </p>
                            <p className="text-xs text-gray-400">
                              {edu.institution}
                              {edu.graduation_year
                                ? ` · ${edu.graduation_year}`
                                : ""}
                            </p>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="mt-3 text-sm text-gray-400">
                        Your degree, institution, graduation year, and academic
                        achievements will appear here.
                      </p>
                    )}
                  </section>

                  {/* Skills */}
                  <section className="rounded-2xl border border-white/10 bg-[#090d0a] p-6 transition hover:border-lime-300/30">
                    <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-violet-400/10 text-violet-300">
                      <Code2 size={22} />
                    </div>

                    <h2 className="text-lg font-semibold">Technical Skills</h2>

                    {resumeData?.skills?.length > 0 ? (
                      <div className="mt-3 flex flex-wrap gap-2">
                        {resumeData.skills.map((skill, idx) => (
                          <span
                            key={idx}
                            className="rounded-lg border border-lime-300/20 bg-lime-300/5 px-3 py-1.5 text-xs text-lime-200"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    ) : (
                      <p className="mt-3 text-sm text-gray-400">
                        Your verified programming languages, frameworks,
                        development tools, and technical skills will appear here.
                      </p>
                    )}
                  </section>

                  {/* Projects */}
                  <section className="rounded-2xl border border-white/10 bg-[#090d0a] p-6 transition hover:border-lime-300/30">
                    <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-blue-400/10 text-blue-300">
                      <Layers size={22} />
                    </div>

                    <h2 className="text-lg font-semibold">Projects</h2>

                    {resumeData?.projects?.length > 0 ? (
                      <div className="mt-3 space-y-3">
                        {resumeData.projects.map((proj, idx) => (
                          <div key={idx}>
                            <p className="text-sm font-medium text-white">
                              {proj.name}
                            </p>
                            <p className="mt-1 text-xs leading-5 text-gray-400">
                              {proj.description}
                            </p>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="mt-3 text-sm text-gray-400">
                        Your project descriptions, technologies used, and
                        verified project links will appear here.
                      </p>
                    )}
                  </section>

                  {/* Experience */}
                  <section className="rounded-2xl border border-white/10 bg-[#090d0a] p-6 transition hover:border-lime-300/30">
                    <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-orange-400/10 text-orange-300">
                      <BriefcaseBusiness size={22} />
                    </div>

                    <h2 className="text-lg font-semibold">Experience</h2>

                    {resumeData?.internships?.length > 0 ? (
                      <div className="mt-3 space-y-3">
                        {resumeData.internships.map((exp, idx) => (
                          <div key={idx}>
                            <p className="text-sm font-medium text-white">
                              {exp.role}
                              {exp.company ? ` · ${exp.company}` : ""}
                            </p>
                            {exp.duration && (
                              <p className="text-xs text-lime-300">
                                {exp.duration}
                              </p>
                            )}
                            <p className="mt-1 text-xs leading-5 text-gray-400">
                              {exp.description}
                            </p>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="mt-3 text-sm text-gray-400">
                        Your internships, employment history, responsibilities,
                        and professional achievements will appear here.
                      </p>
                    )}
                  </section>
                </div>

                {/* Achievements */}
                <section className="mt-5 rounded-2xl border border-white/10 bg-[#090d0a] p-6">
                  <div className="mb-3 flex items-center gap-3">
                    <Award size={20} className="text-lime-300" />
                    <h2 className="text-lg font-semibold">
                      Certifications & Achievements
                    </h2>
                  </div>

                  {resumeData?.certifications?.length > 0 ||
                  resumeData?.achievements?.length > 0 ? (
                    <ul className="space-y-2 text-sm text-gray-400">
                      {(resumeData.certifications || []).map((cert, idx) => (
                        <li key={`c-${idx}`}>• {cert}</li>
                      ))}
                      {(resumeData.achievements || []).map((ach, idx) => (
                        <li key={`a-${idx}`}>• {ach}</li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-sm leading-6 text-gray-400">
                      Verified certifications, awards, and achievements will
                      be displayed here.
                    </p>
                  )}
                </section>

                {/* Contact */}
                <section className="mt-8 rounded-2xl border border-lime-300/20 bg-gradient-to-r from-lime-300/10 to-transparent p-6">
                  <h2 className="text-lg font-semibold">Let's Connect</h2>

                  <p className="mt-2 text-sm text-gray-400">
                    Interested in connecting? Contact information and
                    professional social links can be added to this profile.
                  </p>

                  <div className="mt-5 flex flex-wrap gap-3">
                    <span className="flex items-center gap-2 rounded-xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-gray-400">
                      <Mail size={16} />
                      {resumeData?.email || "Email"}
                    </span>

                    <span className="flex items-center gap-2 rounded-xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-gray-400">
                      Professional Links
                      <ExternalLink size={14} />
                    </span>
                  </div>
                </section>
              </>
            )}
          </div>
        </motion.div>

        {/* Footer */}
        <footer className="mt-8 flex flex-col items-center justify-between gap-3 text-xs text-gray-600 md:flex-row">
          <p>© 2026 RECA_AI. All rights reserved.</p>
          <p className="flex items-center gap-2">
            <Sparkles size={13} className="text-lime-300" />
            Your Resume. Your Digital Identity.
          </p>
        </footer>
      </div>
    </div>
  );
}