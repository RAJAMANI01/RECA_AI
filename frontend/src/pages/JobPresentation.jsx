
import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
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
  AlertCircle,
  LoaderCircle,
  ShieldCheck,
  XCircle,
  Lightbulb,
} from "lucide-react";
import API from "../api";

export default function JobPresentation() {
  const [jobTitle, setJobTitle] = useState("");
  const [company, setCompany] = useState("");
  const [jobDescription, setJobDescription] = useState("");
  const [requiredSkills, setRequiredSkills] = useState("");
  const [presentationMode, setPresentationMode] = useState("Professional");

  const [generated, setGenerated] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [jobMatch, setJobMatch] = useState(null);

  const skills = requiredSkills
    .split(",")
    .map((skill) => skill.trim())
    .filter(Boolean);

  async function handleGenerate(event) {
    event.preventDefault();

    setError("");
    setGenerated(false);
    setJobMatch(null);

    if (!jobTitle.trim() || !company.trim() || !jobDescription.trim()) {
      setError("Please complete the job title, company, and job description.");
      return;
    }

    if (jobDescription.trim().length < 10) {
      setError("Please enter a more detailed job description.");
      return;
    }

    if (jobDescription.length > 15000) {
      setError("Job description must not exceed 15,000 characters.");
      return;
    }

    const resumeId = localStorage.getItem("recai_resume_id");

    if (!resumeId) {
      setError("No uploaded resume was found. Please upload your resume first.");
      return;
    }

    try {
      setLoading(true);

      const response = await API.post(`/job-match/${resumeId}`, {
        job_title: jobTitle.trim(),
        company: company.trim(),
        job_description: jobDescription.trim(),
        required_skills: requiredSkills.trim(),
        presentation_mode: presentationMode,
      });

      const result = response.data?.job_match;

      if (!result) {
        throw new Error("The backend returned an empty job analysis.");
      }

      setJobMatch(result);
      setGenerated(true);
    } catch (err) {
      console.error("Job matching error:", err);

      if (err.response?.status === 404) {
        setError("Your saved resume could not be found. Please upload your resume again.");
      } else if (err.response?.status === 502) {
        setError("AI analysis failed. Check your backend terminal and Gemini API availability, then try again.");
      } else if (err.response?.status === 422) {
        setError("Some submitted information is invalid. Check the job description and try again.");
      } else if (!err.response) {
        setError("Cannot connect to the backend. Make sure your FastAPI server is running at http://127.0.0.1:8000.");
      } else {
        setError(err.response?.data?.detail || "Unable to analyze this job description.");
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#090b0a] text-white">
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-40 right-0 h-96 w-96 rounded-full bg-lime-400/10 blur-[130px]" />
        <div className="absolute bottom-0 left-0 h-96 w-96 rounded-full bg-violet-500/10 blur-[130px]" />
      </div>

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
            Compare your uploaded resume with a target job description.
            RECA_AI analyzes matching requirements, missing evidence, and
            practical ways to strengthen your application.
          </p>
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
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
                    maxLength={150}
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
                    maxLength={150}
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
                  rows={6}
                  maxLength={15000}
                  className="w-full resize-y rounded-xl border border-white/10 bg-[#090d0a] p-4 text-sm leading-6 outline-none transition placeholder:text-gray-600 focus:border-lime-300/60"
                />
                <p className="mt-1 text-right text-xs text-gray-600">
                  {jobDescription.length}/15,000
                </p>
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
                  maxLength={2000}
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
                <div className="flex gap-3 rounded-xl border border-red-400/20 bg-red-400/10 p-3 text-sm text-red-300">
                  <AlertCircle size={18} className="mt-0.5 shrink-0" />
                  <p>{error}</p>
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-lime-300 py-4 font-semibold text-black transition hover:bg-lime-200 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <LoaderCircle size={18} className="animate-spin" />
                    Analyzing your resume...
                  </>
                ) : (
                  <>
                    <WandSparkles size={18} />
                    Analyze job match
                    <ArrowRight size={17} />
                  </>
                )}
              </button>

              <p className="text-center text-xs leading-5 text-gray-500">
                AI analysis uses your saved resume. It will not assume that
                missing resume information means you lack a skill.
              </p>
            </form>
          </motion.section>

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
                  <h3 className="text-lg font-semibold">AI job match analysis</h3>
                  <p className="text-xs text-gray-500">
                    Evidence-based resume comparison
                  </p>
                </div>
              </div>

              <span className="rounded-full border border-violet-400/20 bg-violet-400/10 px-3 py-1.5 text-[10px] font-medium text-violet-300">
                {generated ? "ANALYZED" : "AI PREVIEW"}
              </span>
            </div>

            {!generated ? (
              <div className="flex min-h-[510px] flex-col items-center justify-center rounded-2xl border border-dashed border-white/10 bg-[#090d0a]/70 px-6 text-center">
                <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-3xl bg-lime-300/10 text-lime-300">
                  {loading ? (
                    <LoaderCircle size={34} className="animate-spin" />
                  ) : (
                    <FileText size={34} />
                  )}
                </div>

                <h4 className="text-xl font-semibold">
                  {loading ? "Analyzing your profile" : "Your analysis starts here"}
                </h4>

                <p className="mt-3 max-w-sm text-sm leading-6 text-gray-500">
                  {loading
                    ? "Gemini is comparing the job requirements with the information in your uploaded resume."
                    : "Enter a job description and let RECA_AI identify matching requirements, missing evidence, and improvement suggestions."}
                </p>

                <div className="mt-7 flex items-center gap-2 text-xs text-gray-600">
                  <ShieldCheck size={14} className="text-lime-300" />
                  Resume-grounded AI analysis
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
                  <div className="mb-4 flex items-center justify-between">
                    <span className="text-xs font-semibold tracking-widest text-lime-300">
                      JOB MATCH ASSESSMENT
                    </span>
                    <Sparkles size={18} className="text-lime-300" />
                  </div>

                  <h4 className="text-2xl font-bold">{jobTitle}</h4>
                  <p className="mt-2 flex items-center gap-2 text-sm text-gray-400">
                    <Building2 size={15} />
                    {company}
                  </p>

                  <div className="mt-5 rounded-xl border border-white/10 bg-black/20 p-4">
                    <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-gray-500">
                      Overall assessment
                    </p>
                    <p className="text-sm leading-7 text-gray-200">
                      {jobMatch?.overall_assessment || "No assessment was returned."}
                    </p>
                  </div>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-2xl border border-lime-300/20 bg-lime-300/5 p-5">
                    <div className="flex items-center gap-2 text-lime-300">
                      <CheckCircle2 size={18} />
                      <span className="text-sm font-semibold">Matching requirements</span>
                    </div>
                    <p className="mt-3 text-3xl font-bold tabular-nums">
                      {jobMatch?.matching_requirements?.length || 0}
                    </p>
                    <p className="mt-1 text-xs text-gray-500">
                      Supported by resume evidence
                    </p>
                  </div>

                  <div className="rounded-2xl border border-amber-300/20 bg-amber-300/5 p-5">
                    <div className="flex items-center gap-2 text-amber-300">
                      <XCircle size={18} />
                      <span className="text-sm font-semibold">Not demonstrated</span>
                    </div>
                    <p className="mt-3 text-3xl font-bold tabular-nums">
                      {jobMatch?.missing_requirements?.length || 0}
                    </p>
                    <p className="mt-1 text-xs text-gray-500">
                      Not sufficiently shown in the resume
                    </p>
                  </div>
                </div>

                <div className="rounded-2xl border border-white/10 bg-[#090d0a] p-5">
                  <h5 className="mb-4 flex items-center gap-2 font-semibold">
                    <CheckCircle2 size={18} className="text-lime-300" />
                    Matching requirements
                  </h5>

                  {jobMatch?.matching_requirements?.length > 0 ? (
                    <div className="space-y-4">
                      {jobMatch.matching_requirements.map((item, index) => (
                        <div
                          key={`${item.requirement}-${index}`}
                          className="rounded-xl border border-lime-300/10 bg-lime-300/[0.03] p-4"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <h6 className="text-sm font-semibold text-gray-200">
                              {item.requirement}
                            </h6>
                            <span className="rounded-full bg-lime-300/10 px-2.5 py-1 text-[10px] font-medium text-lime-300">
                              {item.status || "Matching"}
                            </span>
                          </div>

                          <p className="mt-2 text-sm leading-6 text-gray-400">
                            {item.explanation}
                          </p>

                          {item.evidence?.length > 0 && (
                            <div className="mt-3 space-y-2">
                              {item.evidence.map((evidence, evidenceIndex) => (
                                <p
                                  key={evidenceIndex}
                                  className="rounded-lg border-l-2 border-lime-300/50 bg-black/20 px-3 py-2 text-xs leading-5 text-gray-400"
                                >
                                  "{evidence}"
                                </p>
                              ))}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-sm text-gray-500">
                      No matching requirements were identified.
                    </p>
                  )}
                </div>

                <div className="rounded-2xl border border-white/10 bg-[#090d0a] p-5">
                  <h5 className="mb-4 flex items-center gap-2 font-semibold">
                    <AlertCircle size={18} className="text-amber-300" />
                    Requirements not demonstrated
                  </h5>

                  {jobMatch?.missing_requirements?.length > 0 ? (
                    <div className="space-y-4">
                      {jobMatch.missing_requirements.map((item, index) => (
                        <div
                          key={`${item.requirement}-${index}`}
                          className="rounded-xl border border-amber-300/10 bg-amber-300/[0.03] p-4"
                        >
                          <h6 className="text-sm font-semibold text-gray-200">
                            {item.requirement}
                          </h6>
                          <p className="mt-2 text-sm leading-6 text-gray-400">
                            {item.explanation}
                          </p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-sm text-gray-500">
                      No missing requirements were returned by the analysis.
                    </p>
                  )}
                </div>

                <div className="rounded-2xl border border-violet-400/20 bg-violet-400/5 p-5">
                  <h5 className="mb-4 flex items-center gap-2 font-semibold">
                    <Lightbulb size={18} className="text-violet-300" />
                    Improvement suggestions
                  </h5>

                  {jobMatch?.improvement_suggestions?.length > 0 ? (
                    <ul className="space-y-3">
                      {jobMatch.improvement_suggestions.map((suggestion, index) => (
                        <li
                          key={index}
                          className="flex gap-3 text-sm leading-6 text-gray-300"
                        >
                          <span className="mt-0.5 text-violet-300">•</span>
                          <span>{suggestion}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-sm text-gray-500">
                      No improvement suggestions were returned.
                    </p>
                  )}
                </div>

                <div className="rounded-xl border border-amber-300/20 bg-amber-300/5 p-4">
                  <div className="flex gap-3">
                    <Info size={17} className="mt-0.5 shrink-0 text-amber-300" />
                    <p className="text-xs leading-6 text-gray-400">
                      A requirement marked as not demonstrated means the
                      uploaded resume does not provide enough evidence. It
                      does not prove that you lack that skill or experience.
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
