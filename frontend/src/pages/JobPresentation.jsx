import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import API, { getStoredUser, getStoredResumeId } from "../api";
import {
  ArrowLeft,
  ArrowRight,
  BriefcaseBusiness,
  Building2,
  Target,
  FileText,
  Sparkles,
  CheckCircle2,
  Layers3,
  WandSparkles,
  Eye,
  ChevronRight,
  Info,
} from "lucide-react";

export default function JobPresentation() {
  const [jobTitle, setJobTitle] = useState("");
  const [company, setCompany] = useState("");
  const [jobDescription, setJobDescription] = useState("");
  const [requiredSkills, setRequiredSkills] = useState("");
  const [presentationMode, setPresentationMode] = useState("Professional");
  const [generated, setGenerated] = useState(false);
  const [loading, setLoading] = useState(false);
  const [jobMatch, setJobMatch] = useState(null);
  const [error, setError] = useState("");

  const skills = requiredSkills
    .split(",")
    .map((skill) => skill.trim())
    .filter(Boolean);

  async function handleGenerate(event) {
    event.preventDefault();

    if (!jobTitle.trim() || !company.trim() || !jobDescription.trim()) {
      setError("Please complete the job title, company, and job description.");
      setGenerated(false);
      return;
    }

    setError("");
    setLoading(true);

    try {
      let resumeId = getStoredResumeId();
      if (!resumeId) {
        const user = getStoredUser();
        const latest = await API.get(
          `/resume/latest${user?.id ? `?user_id=${user.id}` : ""}`
        );
        resumeId = latest.data?.resume?.id;
        if (resumeId) {
          localStorage.setItem("recai_resume_id", String(resumeId));
        }
      }

      if (!resumeId) {
        setError("Please upload a resume first before running job match.");
        setLoading(false);
        return;
      }

      const { data } = await API.post(`/job-match/${resumeId}`, {
        job_title: jobTitle.trim(),
        company: company.trim(),
        job_description: jobDescription.trim(),
        required_skills: requiredSkills.trim(),
        presentation_mode: presentationMode,
      });

      setJobMatch(data.job_match || null);
      setGenerated(true);
    } catch (err) {
      setError(
        err.response?.data?.detail ||
          "Unable to analyze job description. Please try again."
      );
      setGenerated(false);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#090b0a] text-white">
      {/* Background */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-40 right-0 h-96 w-96 rounded-full bg-lime-400/10 blur-[130px]" />
        <div className="absolute bottom-0 left-0 h-96 w-96 rounded-full bg-violet-500/10 blur-[130px]" />
      </div>

      {/* Header */}
      <header className="relative z-10 border-b border-white/10 bg-[#090b0a]/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5">
          <Link to="/dashboard" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-lime-300 text-black">
              <Layers3 size={21} />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-wide">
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
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10"
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-lime-300/20 bg-lime-300/5 px-4 py-2 text-xs font-medium text-lime-300">
            <Target size={14} />
            CAREER CUSTOMIZATION
          </div>

          <h2 className="text-3xl font-bold tracking-tight md:text-5xl">
            One profile.
            <span className="text-lime-300"> Every opportunity.</span>
          </h2>

          <p className="mt-4 max-w-2xl text-sm leading-7 text-gray-400 md:text-base">
            Prepare a job-focused resume presentation by entering the role
            you're targeting. Review the opportunity details before presenting
            your professional profile.
          </p>
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          {/* Form */}
          <motion.section
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="h-fit rounded-3xl border border-white/10 bg-[#111512]/90 p-6 shadow-2xl md:p-8"
          >
            <div className="mb-7 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-lime-300/10 text-lime-300">
                <BriefcaseBusiness size={21} />
              </div>
              <div>
                <h3 className="text-lg font-semibold">Target opportunity</h3>
                <p className="text-xs text-gray-500">
                  Enter the job details
                </p>
              </div>
            </div>

            <form onSubmit={handleGenerate} className="space-y-5">
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-300">
                  Target job title *
                </label>
                <div className="relative">
                  <BriefcaseBusiness
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
                    size={17}
                  />
                  <input
                    value={jobTitle}
                    onChange={(e) => setJobTitle(e.target.value)}
                    placeholder="e.g. Software Developer"
                    className="w-full rounded-xl border border-white/10 bg-[#090d0a] py-3.5 pl-11 pr-4 text-sm outline-none transition placeholder:text-gray-600 focus:border-lime-300/60"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-300">
                  Company name *
                </label>
                <div className="relative">
                  <Building2
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
                    size={17}
                  />
                  <input
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="e.g. Your target company"
                    className="w-full rounded-xl border border-white/10 bg-[#090d0a] py-3.5 pl-11 pr-4 text-sm outline-none transition placeholder:text-gray-600 focus:border-lime-300/60"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-300">
                  Job description *
                </label>
                <textarea
                  value={jobDescription}
                  onChange={(e) => setJobDescription(e.target.value)}
                  placeholder="Paste the job description and responsibilities here..."
                  rows={5}
                  className="w-full resize-y rounded-xl border border-white/10 bg-[#090d0a] p-4 text-sm leading-6 outline-none transition placeholder:text-gray-600 focus:border-lime-300/60"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-300">
                  Required skills
                </label>
                <textarea
                  value={requiredSkills}
                  onChange={(e) => setRequiredSkills(e.target.value)}
                  placeholder="Java, Python, SQL, React, Problem Solving"
                  rows={3}
                  className="w-full resize-y rounded-xl border border-white/10 bg-[#090d0a] p-4 text-sm leading-6 outline-none transition placeholder:text-gray-600 focus:border-lime-300/60"
                />
                <p className="mt-2 text-xs text-gray-500">
                  Separate skills with commas.
                </p>
              </div>

              <div>
                <label className="mb-3 block text-sm font-medium text-gray-300">
                  Presentation style
                </label>

                <div className="grid grid-cols-3 gap-2">
                  {["Professional", "Confident", "Friendly"].map((mode) => (
                    <button
                      type="button"
                      key={mode}
                      onClick={() => setPresentationMode(mode)}
                      className={`rounded-xl border px-2 py-3 text-xs transition ${
                        presentationMode === mode
                          ? "border-lime-300 bg-lime-300/10 text-lime-300"
                          : "border-white/10 bg-[#090d0a] text-gray-400 hover:border-white/30"
                      }`}
                    >
                      {mode}
                    </button>
                  ))}
                </div>
              </div>

              {error && (
                <p className="rounded-xl border border-red-400/20 bg-red-400/10 p-3 text-sm text-red-300">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-lime-300 py-4 font-semibold text-black transition hover:bg-lime-200 disabled:opacity-50"
              >
                <WandSparkles size={18} />
                {loading
                  ? "Analyzing job match..."
                  : "Generate presentation preview"}
                <ArrowRight size={17} />
              </button>
            </form>
          </motion.section>

          {/* Preview */}
          <motion.section
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="rounded-3xl border border-white/10 bg-[#111512]/90 p-6 shadow-2xl md:p-8"
          >
            <div className="mb-7 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-400/10 text-violet-300">
                  <Eye size={21} />
                </div>
                <div>
                  <h3 className="text-lg font-semibold">Presentation preview</h3>
                  <p className="text-xs text-gray-500">
                    Your job-focused profile
                  </p>
                </div>
              </div>

              <span className="rounded-full border border-violet-400/20 bg-violet-400/10 px-3 py-1.5 text-[10px] font-medium text-violet-300">
                {jobMatch ? "AI MATCHED" : "PREVIEW"}
              </span>
            </div>

            {!generated ? (
              <div className="flex min-h-[510px] flex-col items-center justify-center rounded-2xl border border-dashed border-white/10 bg-[#090d0a]/70 px-6 text-center">
                <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-3xl bg-lime-300/10 text-lime-300">
                  <FileText size={34} />
                </div>
                <h4 className="text-xl font-semibold">
                  Your presentation starts here
                </h4>
                <p className="mt-3 max-w-sm text-sm leading-6 text-gray-500">
                  Enter your target job details and generate a preview of your
                  job-specific presentation.
                </p>
                <div className="mt-7 flex items-center gap-2 text-xs text-gray-600">
                  <Sparkles size={14} className="text-lime-300" />
                  Customized presentation workspace
                </div>
              </div>
            ) : (
              <motion.div
                key="generated-preview"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-5"
              >
                <div className="rounded-2xl border border-lime-300/20 bg-gradient-to-br from-lime-300/10 to-transparent p-6">
                  <div className="mb-5 flex items-center justify-between">
                    <span className="text-xs font-semibold tracking-widest text-lime-300">
                      JOB PRESENTATION
                    </span>
                    <Sparkles size={18} className="text-lime-300" />
                  </div>

                  <h4 className="text-2xl font-bold">{jobTitle}</h4>
                  <p className="mt-2 flex items-center gap-2 text-sm text-gray-400">
                    <Building2 size={15} />
                    {company}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    <span className="rounded-full border border-white/10 bg-black/20 px-3 py-1.5 text-xs text-gray-300">
                      {presentationMode} style
                    </span>
                    <span className="rounded-full border border-lime-300/20 bg-lime-300/10 px-3 py-1.5 text-xs text-lime-300">
                      Target role
                    </span>
                  </div>
                </div>

                <div className="rounded-2xl border border-white/10 bg-[#090d0a] p-5">
                  <h5 className="mb-3 flex items-center gap-2 font-semibold">
                    <FileText size={17} className="text-lime-300" />
                    Opportunity overview
                  </h5>
                  <p className="whitespace-pre-wrap text-sm leading-7 text-gray-400">
                    {jobDescription}
                  </p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-[#090d0a] p-5">
                  <h5 className="mb-4 flex items-center gap-2 font-semibold">
                    <Layers3 size={17} className="text-lime-300" />
                    Required skills
                  </h5>

                  {skills.length > 0 ? (
                    <div className="flex flex-wrap gap-2">
                      {skills.map((skill, index) => (
                        <span
                          key={`${skill}-${index}`}
                          className="rounded-lg border border-lime-300/20 bg-lime-300/5 px-3 py-2 text-xs text-lime-200"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  ) : (
                    <p className="text-sm text-gray-500">
                      No individual skills entered.
                    </p>
                  )}
                </div>

                <div className="rounded-2xl border border-white/10 bg-[#090d0a] p-5">
                  <h5 className="mb-3 flex items-center gap-2 font-semibold">
                    <CheckCircle2 size={17} className="text-lime-300" />
                    Candidate profile
                  </h5>

                  {jobMatch ? (
                    <div className="space-y-4 text-sm leading-6 text-gray-400">
                      <p>{jobMatch.overall_assessment}</p>

                      {jobMatch.matching_requirements?.length > 0 && (
                        <div>
                          <p className="mb-2 text-xs font-semibold text-lime-300">
                            Matching Requirements
                          </p>
                          <ul className="space-y-2">
                            {jobMatch.matching_requirements.map((item, idx) => (
                              <li key={idx} className="text-xs text-gray-300">
                                • <strong>{item.requirement}:</strong>{" "}
                                {item.explanation}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {jobMatch.missing_requirements?.length > 0 && (
                        <div>
                          <p className="mb-2 text-xs font-semibold text-amber-300">
                            Gaps / Not Demonstrated in Resume
                          </p>
                          <ul className="space-y-2">
                            {jobMatch.missing_requirements.map((item, idx) => (
                              <li key={idx} className="text-xs text-gray-400">
                                • <strong>{item.requirement}:</strong>{" "}
                                {item.explanation}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {jobMatch.improvement_suggestions?.length > 0 && (
                        <div>
                          <p className="mb-2 text-xs font-semibold text-violet-300">
                            Suggestions
                          </p>
                          <ul className="space-y-1">
                            {jobMatch.improvement_suggestions.map(
                              (tip, idx) => (
                                <li key={idx} className="text-xs text-gray-400">
                                  • {tip}
                                </li>
                              )
                            )}
                          </ul>
                        </div>
                      )}
                    </div>
                  ) : (
                    <p className="text-sm leading-6 text-gray-400">
                      Your verified education, skills, projects, and experience
                      will be displayed here after your resume is processed and
                      connected to the backend.
                    </p>
                  )}
                </div>

                <div className="rounded-xl border border-amber-300/20 bg-amber-300/5 p-4">
                  <div className="flex gap-3">
                    <Info size={17} className="mt-0.5 shrink-0 text-amber-300" />
                    <p className="text-xs leading-6 text-gray-400">
                      This analysis is generated directly from your verified
                      resume data without inventing qualifications.
                    </p>
                  </div>
                </div>

                <Link
                  to="/avatar-presentation"
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-lime-300 py-4 font-semibold text-black transition hover:bg-lime-200"
                >
                  Continue to avatar presentation
                  <ChevronRight size={18} />
                </Link>
              </motion.div>
            )}
          </motion.section>
        </div>
      </main>
    </div>
  );
}