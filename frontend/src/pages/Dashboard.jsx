
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../api";
import {
  LayoutDashboard,
  GraduationCap,
  Code2,
  FolderKanban,
  BriefcaseBusiness,
  Settings,
  Menu,
  X,
  ArrowUpRight,
  ArrowRight,
  Sparkles,
  ChevronRight,
  UserRound,
  TrendingUp,
  FileText,
  Bot,
  Plus,
  Mic2,
  Languages,
  Pencil,
  CircleCheck,
  MessageCircle,
  Share2,
  LogOut,
  Award,
  Mail,
  Phone,
} from "lucide-react";

const navigation = [
  { label: "Overview", icon: LayoutDashboard, id: "overview" },
  { label: "Education", icon: GraduationCap, id: "education" },
  { label: "Skills", icon: Code2, id: "skills" },
  { label: "Projects", icon: FolderKanban, id: "projects" },
  { label: "Experience", icon: BriefcaseBusiness, id: "experience" },
];

function readLocalStorage(key) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : null;
  } catch {
    return null;
  }
}

function SectionHeading({ title, subtitle, action }) {
  return (
    <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
      <div>
        <h2 className="text-xl font-semibold tracking-tight text-white">
          {title}
        </h2>
        <p className="mt-1 text-sm text-[#858b84]">{subtitle}</p>
      </div>
      {action}
    </div>
  );
}

function StatCard({ icon: Icon, label, value, note, accent }) {
  return (
    <div className="rounded-2xl border border-white/[0.07] bg-[#111512] p-5 transition hover:border-[#a3e635]/30">
      <div className="flex items-center justify-between">
        <div className="rounded-xl bg-white/[0.05] p-3">
          <Icon size={19} className={accent} />
        </div>
        <ArrowUpRight size={17} className="text-[#70776f]" />
      </div>
      <p className="mt-5 text-sm text-[#929991]">{label}</p>
      <h3 className="mt-1 text-3xl font-semibold text-white">{value}</h3>
      <p className="mt-2 text-xs text-[#737b72]">{note}</p>
    </div>
  );
}

function EmptyState({ icon: Icon, title, description }) {
  return (
    <div className="rounded-2xl border border-dashed border-white/10 bg-[#111512] p-7">
      <div className="flex items-start gap-4">
        <div className="rounded-xl bg-white/[0.05] p-3 text-[#a3e635]">
          <Icon size={22} />
        </div>
        <div>
          <h3 className="font-semibold text-white">{title}</h3>
          <p className="mt-2 text-sm leading-6 text-[#858d83]">
            {description}
          </p>
        </div>
      </div>
    </div>
  );
}

function Dashboard() {
  const navigate = useNavigate();

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("overview");
  const [profileOpen, setProfileOpen] = useState(false);

  const [currentUser] = useState(() =>
    readLocalStorage("recai_demo_user")
  );

  const [preferences] = useState(() =>
    readLocalStorage("recai_avatar_preferences")
  );

  const [resumeData, setResumeData] = useState(() =>
    readLocalStorage("recai_resume_data")
  );

  const [resumeLoading, setResumeLoading] = useState(true);
  const [resumeError, setResumeError] = useState("");

  // Fetch the latest resume saved in the backend database.
  useEffect(() => {
    let cancelled = false;

    async function fetchLatestResume() {
      if (!currentUser?.id) {
        setResumeLoading(false);
        setResumeError("User information is unavailable. Please log in again.");
        return;
      }

      try {
        setResumeLoading(true);
        setResumeError("");

        const response = await API.get("/resume/latest", {
          params: { user_id: currentUser.id },
        });

        const savedResume = response.data?.resume;
        const latestResumeData = savedResume?.resume_data;

        if (!latestResumeData) {
          throw new Error("Resume data was not found in the server response.");
        }

        if (!cancelled) {
          setResumeData(latestResumeData);

          localStorage.setItem(
            "recai_resume_data",
            JSON.stringify(latestResumeData)
          );

          localStorage.setItem(
            "recai_resume_id",
            String(savedResume.id)
          );
        }
      } catch (error) {
        console.error("Resume loading error:", error);

        if (!cancelled) {
          setResumeError(
            error.response?.data?.detail ||
              error.message ||
              "Unable to load your saved resume."
          );
        }
      } finally {
        if (!cancelled) {
          setResumeLoading(false);
        }
      }
    }

    fetchLatestResume();

    return () => {
      cancelled = true;
    };
  }, [currentUser]);

  // Listen for resume changes from another browser tab.
  useEffect(() => {
    function handleStorageChange(event) {
      if (event.key === "recai_resume_data") {
        setResumeData(readLocalStorage("recai_resume_data"));
      }
    }

    window.addEventListener("storage", handleStorageChange);

    return () => {
      window.removeEventListener("storage", handleStorageChange);
    };
  }, []);

  const education = Array.isArray(resumeData?.education)
    ? resumeData.education
    : [];

  const skills = Array.isArray(resumeData?.skills)
    ? resumeData.skills
    : [];

  const projects = Array.isArray(resumeData?.projects)
    ? resumeData.projects
    : [];

  const internships = Array.isArray(resumeData?.internships)
    ? resumeData.internships
    : [];

  const certifications = Array.isArray(resumeData?.certifications)
    ? resumeData.certifications
    : [];

  const achievements = Array.isArray(resumeData?.achievements)
    ? resumeData.achievements
    : [];

  const candidateName =
    resumeData?.full_name || currentUser?.name || "Your Name";

  const hasResume = Boolean(resumeData);

  function handleLogout() {
    localStorage.removeItem("recai_demo_user");
    setProfileOpen(false);
    navigate("/login");
  }

  function navigateToSection(id) {
    setActiveSection(id);
    setSidebarOpen(false);

    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }

  return (
    <div className="min-h-screen bg-[#090b0a] text-[#f4f5f0]">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/70 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-[260px] flex-col border-r border-white/[0.07] bg-[#0d100e] transition-transform duration-300 lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-[76px] items-center justify-between border-b border-white/[0.07] px-6">
          <Link to="/" className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#a3e635] text-[#10140d]">
              <Sparkles size={21} />
            </div>
            <span className="text-xl font-bold tracking-tight text-white">
              RECA<span className="text-[#a3e635]">_AI</span>
            </span>
          </Link>

          <button
            onClick={() => setSidebarOpen(false)}
            className="text-[#929991] lg:hidden"
            aria-label="Close sidebar"
          >
            <X size={21} />
          </button>
        </div>

        <div className="px-5 pt-8">
          <p className="mb-4 px-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#666e65]">
            Workspace
          </p>

          <nav className="space-y-1">
            {navigation.map((item) => {
              const Icon = item.icon;
              const active = activeSection === item.id;

              return (
                <button
                  key={item.id}
                  onClick={() => navigateToSection(item.id)}
                  className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm transition ${
                    active
                      ? "bg-[#a3e635]/10 font-semibold text-[#b5ff65]"
                      : "text-[#969e94] hover:bg-white/[0.04] hover:text-white"
                  }`}
                >
                  <Icon size={18} />
                  {item.label}
                  {active && (
                    <span className="ml-auto h-1.5 w-1.5 rounded-full bg-[#a3e635]" />
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="mt-9 px-5">
          <p className="mb-4 px-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#666e65]">
            Account
          </p>

          <Link
            to="/avatar-setup"
            className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm text-[#969e94] transition hover:bg-white/[0.04] hover:text-white"
          >
            <Settings size={18} />
            Preferences
          </Link>
        </div>

        <div className="mt-auto p-5">
          <div className="rounded-2xl border border-[#a3e635]/15 bg-gradient-to-br from-[#a3e635]/10 to-[#8b5cf6]/10 p-4">
            <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-xl bg-[#a3e635]/15 text-[#b5ff65]">
              <Bot size={19} />
            </div>

            <h3 className="text-sm font-semibold text-white">
              Meet your Career Twin
            </h3>

            <p className="mt-2 text-xs leading-5 text-[#929991]">
              Let recruiters explore your professional profile through an
              interactive AI chat.
            </p>

            <Link
              to="/career-twin"
              className="mt-4 flex items-center justify-between text-xs font-semibold text-[#b5ff65]"
            >
              Explore Career Twin <ArrowUpRight size={15} />
            </Link>
          </div>

          <p className="mt-5 text-center text-[10px] text-[#555d54]">
            RECA_AI · Your Digital Identity
          </p>
        </div>
      </aside>

      {/* Main content */}
      <main className="min-h-screen lg:ml-[260px]">
        {/* Top navigation */}
        <header className="sticky top-0 z-30 flex h-[76px] items-center justify-between border-b border-white/[0.07] bg-[#090b0a]/90 px-5 backdrop-blur-xl md:px-8">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="text-[#a3e635] lg:hidden"
              aria-label="Open sidebar"
            >
              <Menu size={23} />
            </button>

            <div>
              <p className="text-xs text-[#737b72]">
                Workspace / Dashboard
              </p>
              <h1 className="text-sm font-semibold text-white">
                Career Dashboard
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/upload"
              className="hidden items-center gap-2 rounded-xl border border-white/[0.08] bg-[#111512] px-3 py-2 text-xs text-[#929991] transition hover:border-[#a3e635]/30 sm:flex"
            >
              <FileText size={15} />
              Upload resume
            </Link>

            <div className="relative">
              <button
                type="button"
                onClick={() => setProfileOpen(!profileOpen)}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#a3e635]/30 bg-[#a3e635]/10 text-sm font-bold text-[#b5ff65] transition hover:bg-[#a3e635]/20"
                aria-label="Open profile menu"
              >
                {(currentUser?.name || candidateName || "R")
                  .charAt(0)
                  .toUpperCase()}
              </button>

              {profileOpen && (
                <div className="absolute right-0 top-12 z-50 w-64 rounded-xl border border-white/10 bg-[#151a16] p-4 shadow-xl">
                  <p className="font-semibold text-white">
                    {currentUser?.name || candidateName}
                  </p>

                  <p className="mt-1 break-all text-xs text-[#929991]">
                    {resumeData?.email ||
                      currentUser?.email ||
                      "No email available"}
                  </p>

                  <div className="my-3 border-t border-white/10" />

                  <button
                    type="button"
                    onClick={handleLogout}
                    className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-red-400 transition hover:bg-red-400/10"
                  >
                    <LogOut size={16} />
                    Logout
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        <div className="mx-auto max-w-[1500px] space-y-9 p-5 md:p-8">
          {/* Loading and error status */}
          {resumeLoading && (
            <div className="rounded-xl border border-[#a3e635]/20 bg-[#a3e635]/[0.06] px-4 py-3 text-sm text-[#b5ff65]">
              Loading your latest resume from the database...
            </div>
          )}

          {!resumeLoading && resumeError && (
            <div className="rounded-xl border border-orange-400/20 bg-orange-400/[0.06] px-4 py-3 text-sm text-orange-300">
              {resumeError}
              {hasResume && (
                <span className="block mt-1 text-xs text-[#929991]">
                  Showing the resume data already saved in this browser.
                </span>
              )}
            </div>
          )}

          {/* Overview */}
          <section id="overview" className="scroll-mt-24">
            <div className="relative overflow-hidden rounded-3xl border border-[#a3e635]/15 bg-gradient-to-br from-[#151d14] via-[#111512] to-[#171127] p-6 md:p-9">
              <div className="pointer-events-none absolute -right-20 -top-28 h-72 w-72 rounded-full bg-[#a3e635]/10 blur-[90px]" />

              <div className="relative z-10 flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
                <div className="max-w-2xl">
                  <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#a3e635]/20 bg-[#a3e635]/10 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.15em] text-[#b5ff65]">
                    <Sparkles size={13} />
                    Your professional space
                  </div>

                  <h2 className="text-3xl font-semibold leading-tight tracking-tight text-white md:text-4xl">
                    Welcome, {candidateName}!
                    <br />
                    <span className="text-[#b5ff65]">
                      Your career. Your identity.
                    </span>
                  </h2>

                  <p className="mt-4 max-w-lg text-sm leading-7 text-[#a0a99e]">
                    {resumeData?.professional_summary ||
                      "Your skills, projects and achievements deserve more than a traditional resume. Explore your professional identity with RECA_AI."}
                  </p>

                  <div className="mt-7 flex flex-wrap gap-3">
                    <Link
                      to="/avatar-presentation"
                      className="inline-flex items-center gap-2 rounded-xl bg-[#a3e635] px-5 py-3 text-sm font-bold text-[#11150d] transition hover:bg-[#b5ff65]"
                    >
                      <Sparkles size={16} />
                      Preview Presentation
                      <ArrowUpRight size={16} />
                    </Link>

                    <Link
                      to="/avatar-setup"
                      className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/[0.08]"
                    >
                      <Pencil size={15} />
                      Edit Preferences
                    </Link>
                  </div>
                </div>

                <div className="relative mx-auto flex h-52 w-52 shrink-0 items-center justify-center lg:mr-8">
                  <div className="absolute inset-0 rounded-full border border-[#a3e635]/10" />
                  <div className="absolute inset-4 rounded-full border border-dashed border-[#a3e635]/20" />
                  <div className="absolute inset-8 rounded-full bg-gradient-to-br from-[#a3e635]/20 to-violet-500/20 blur-xl" />

                  <div className="relative flex h-32 w-32 items-center justify-center rounded-full border border-[#a3e635]/30 bg-[#171e16] shadow-[0_0_50px_rgba(163,230,53,0.12)]">
                    <UserRound size={66} className="text-[#b5ff65]" />
                  </div>

                  <div className="absolute bottom-2 right-1 rounded-xl border border-[#a3e635]/20 bg-[#101510] px-3 py-2 text-[10px] text-[#b5ff65]">
                    <span className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-[#a3e635]" />
                    Avatar preferences
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Statistics */}
          <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <StatCard
              icon={FileText}
              label="Resume Status"
              value={hasResume ? "Analyzed" : "Pending"}
              note={hasResume ? "Resume data loaded" : "Upload your resume"}
              accent="text-[#b5ff65]"
            />

            <StatCard
              icon={Code2}
              label="Skills"
              value={skills.length}
              note="Extracted from your resume"
              accent="text-violet-400"
            />

            <StatCard
              icon={FolderKanban}
              label="Projects"
              value={projects.length}
              note="Extracted from your resume"
              accent="text-sky-400"
            />

            <StatCard
              icon={TrendingUp}
              label="Experience"
              value={internships.length}
              note="Internships extracted"
              accent="text-orange-300"
            />
          </section>

          {/* Professional Profile */}
          <section className="grid gap-5 xl:grid-cols-3">
            <div className="rounded-2xl border border-white/[0.07] bg-[#111512] p-6 xl:col-span-2">
              <SectionHeading
                title="Professional Profile"
                subtitle="Information extracted from your resume"
                action={
                  <span
                    className={`rounded-full border px-3 py-1 text-[10px] ${
                      hasResume
                        ? "border-[#a3e635]/20 bg-[#a3e635]/10 text-[#b5ff65]"
                        : "border-orange-400/20 bg-orange-400/10 text-orange-300"
                    }`}
                  >
                    {hasResume ? "Resume analyzed" : "Resume pending"}
                  </span>
                }
              />

              <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl border border-[#a3e635]/20 bg-[#a3e635]/10">
                  <UserRound size={38} className="text-[#b5ff65]" />
                </div>

                <div className="min-w-0 flex-1">
                  <h3 className="text-xl font-semibold text-white">
                    {candidateName}
                  </h3>

                  <p className="mt-1 text-sm text-[#929991]">
                    {resumeData?.professional_summary ||
                      "Professional summary not provided in resume"}
                  </p>

                  <div className="mt-3 flex flex-wrap gap-3 text-xs text-[#858d83]">
                    {resumeData?.email && (
                      <span className="flex items-center gap-1.5">
                        <Mail size={13} />
                        {resumeData.email}
                      </span>
                    )}

                    {resumeData?.phone && (
                      <span className="flex items-center gap-1.5">
                        <Phone size={13} />
                        {resumeData.phone}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {!hasResume && (
                <div className="mt-6">
                  <EmptyState
                    icon={FileText}
                    title="Your resume data is not available"
                    description="Upload and analyze your resume to display your actual professional information here."
                  />
                </div>
              )}

              <div className="mt-6">
                <Link
                  to="/upload"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#a3e635]/20 px-4 py-2.5 text-xs font-semibold text-[#b5ff65] hover:bg-[#a3e635]/10"
                >
                  <Plus size={15} />
                  Upload another resume
                </Link>
              </div>
            </div>

            {/* Avatar preferences */}
            <div className="rounded-2xl border border-white/[0.07] bg-[#111512] p-6">
              <SectionHeading
                title="Avatar Preferences"
                subtitle="Your presentation settings"
              />

              <div className="space-y-4">
                <div className="flex items-center gap-3 rounded-xl bg-white/[0.03] p-3">
                  <div className="rounded-lg bg-[#a3e635]/10 p-2 text-[#b5ff65]">
                    <UserRound size={18} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-[#777f76]">Avatar style</p>
                    <p className="truncate text-sm font-medium text-white">
                      {preferences?.avatar || "Not selected"}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 rounded-xl bg-white/[0.03] p-3">
                  <div className="rounded-lg bg-violet-400/10 p-2 text-violet-300">
                    <Languages size={18} />
                  </div>
                  <div>
                    <p className="text-xs text-[#777f76]">Language</p>
                    <p className="text-sm font-medium text-white">
                      {preferences?.language || "Not selected"}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 rounded-xl bg-white/[0.03] p-3">
                  <div className="rounded-lg bg-sky-400/10 p-2 text-sky-300">
                    <Mic2 size={18} />
                  </div>
                  <div>
                    <p className="text-xs text-[#777f76]">Voice style</p>
                    <p className="text-sm font-medium text-white">
                      {preferences?.voice || "Not selected"}
                    </p>
                  </div>
                </div>

                <Link
                  to="/avatar-setup"
                  className="flex w-full items-center justify-between rounded-xl border border-white/[0.08] px-4 py-3 text-xs font-semibold text-white transition hover:border-[#a3e635]/30"
                >
                  Manage preferences
                  <ChevronRight size={16} />
                </Link>
              </div>
            </div>
          </section>

          {/* Education */}
          <section id="education" className="scroll-mt-24">
            <SectionHeading
              title="Education"
              subtitle="Your academic background from your resume"
            />

            {education.length > 0 ? (
              <div className="space-y-4">
                {education.map((item, index) => (
                  <div
                    key={index}
                    className="rounded-2xl border border-white/[0.07] bg-[#111512] p-6"
                  >
                    <div className="flex items-start gap-4">
                      <div className="rounded-xl bg-violet-400/10 p-3 text-violet-300">
                        <GraduationCap size={22} />
                      </div>
                      <div>
                        <h3 className="font-semibold text-white">
                          {item.degree || "Degree not specified"}
                        </h3>
                        <p className="mt-1 text-sm text-[#b5ff65]">
                          {item.institution || "Institution not specified"}
                        </p>
                        {item.graduation_year && (
                          <p className="mt-2 text-xs text-[#858d83]">
                            Graduation: {item.graduation_year}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <EmptyState
                icon={GraduationCap}
                title="No education details extracted"
                description="Education details will appear here when they are available in your analyzed resume."
              />
            )}
          </section>

          {/* Skills */}
          <section id="skills" className="scroll-mt-24">
            <SectionHeading
              title="Skills & Expertise"
              subtitle="Skills extracted from your actual resume"
            />

            {skills.length > 0 ? (
              <div className="rounded-2xl border border-white/[0.07] bg-[#111512] p-6">
                <div className="mb-5 flex items-center justify-between">
                  <h3 className="text-sm font-semibold text-white">
                    Verified Resume Skills
                  </h3>
                  <span className="text-xs text-[#737b72]">
                    {skills.length} skills
                  </span>
                </div>

                <div className="flex flex-wrap gap-3">
                  {skills.map((skill, index) => (
                    <span
                      key={`${skill}-${index}`}
                      className="rounded-xl border border-[#a3e635]/15 bg-[#a3e635]/[0.07] px-4 py-3 text-sm font-medium text-[#c8f99a]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                <p className="mt-6 text-xs leading-5 text-[#737b72]">
                  These skills were extracted from your resume. No proficiency
                  percentages have been assumed.
                </p>
              </div>
            ) : (
              <EmptyState
                icon={Code2}
                title="No skills extracted"
                description="Skills explicitly mentioned in your resume will appear here. RECA_AI will not invent skills or proficiency levels."
              />
            )}
          </section>

          {/* Projects */}
          <section id="projects" className="scroll-mt-24">
            <SectionHeading
              title="Featured Projects"
              subtitle="Projects extracted from your resume"
            />

            {projects.length > 0 ? (
              <div className="grid gap-5 xl:grid-cols-2">
                {projects.map((project, index) => (
                  <div
                    key={index}
                    className="rounded-2xl border border-white/[0.07] bg-[#111512] p-6 transition hover:border-[#a3e635]/25"
                  >
                    <div className="flex items-start justify-between">
                      <div className="rounded-xl bg-[#a3e635]/10 p-3 text-[#b5ff65]">
                        <FolderKanban size={22} />
                      </div>
                      <span className="rounded-full border border-white/[0.07] px-3 py-1 text-[10px] text-[#777f76]">
                        Resume project
                      </span>
                    </div>

                    <h3 className="mt-5 text-lg font-semibold text-white">
                      {project.name || "Project name not specified"}
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-[#858d83]">
                      {project.description ||
                        "No project description was provided in the resume."}
                    </p>

                    {Array.isArray(project.technologies) &&
                      project.technologies.length > 0 && (
                        <div className="mt-5 flex flex-wrap gap-2">
                          {project.technologies.map((technology, techIndex) => (
                            <span
                              key={techIndex}
                              className="rounded-lg bg-white/[0.05] px-3 py-1.5 text-[10px] text-[#b5ff65]"
                            >
                              {technology}
                            </span>
                          ))}
                        </div>
                      )}
                  </div>
                ))}
              </div>
            ) : (
              <EmptyState
                icon={FolderKanban}
                title="No projects extracted"
                description="Your resume projects and their descriptions will appear here after they are extracted by Gemini."
              />
            )}
          </section>

          {/* Experience */}
          <section id="experience" className="scroll-mt-24">
            <SectionHeading
              title="Internships & Experience"
              subtitle="Professional experience mentioned in your resume"
            />

            {internships.length > 0 ? (
              <div className="space-y-4">
                {internships.map((item, index) => (
                  <div
                    key={index}
                    className="rounded-2xl border border-white/[0.07] bg-[#111512] p-6"
                  >
                    <div className="flex items-start gap-4">
                      <div className="rounded-xl bg-sky-400/10 p-3 text-sky-300">
                        <BriefcaseBusiness size={22} />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-white">
                          {item.role || "Role not specified"}
                        </h3>
                        <p className="mt-1 text-sm text-[#b5ff65]">
                          {item.company || "Company not specified"}
                        </p>
                        {item.duration && (
                          <p className="mt-2 text-xs text-[#858d83]">
                            {item.duration}
                          </p>
                        )}
                        {item.description && (
                          <p className="mt-3 text-sm leading-6 text-[#929991]">
                            {item.description}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <EmptyState
                icon={BriefcaseBusiness}
                title="No internships extracted"
                description="Internship and experience details from your resume will be displayed here. Missing information will not be assumed."
              />
            )}
          </section>

          {/* Certifications */}
          <section>
            <SectionHeading
              title="Certifications"
              subtitle="Certifications listed in your resume"
            />

            {certifications.length > 0 ? (
              <div className="rounded-2xl border border-white/[0.07] bg-[#111512] p-6">
                <div className="space-y-3">
                  {certifications.map((item, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-3 rounded-xl bg-white/[0.03] p-4"
                    >
                      <Award size={19} className="text-[#b5ff65]" />
                      <p className="text-sm text-white">{item}</p>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <EmptyState
                icon={Award}
                title="No certifications extracted"
                description="Certifications mentioned in your resume will appear here."
              />
            )}
          </section>

          {/* Achievements */}
          <section>
            <SectionHeading
              title="Achievements"
              subtitle="Achievements extracted from your resume"
            />

            {achievements.length > 0 ? (
              <div className="rounded-2xl border border-white/[0.07] bg-[#111512] p-6">
                <div className="space-y-3">
                  {achievements.map((item, index) => (
                    <div
                      key={index}
                      className="flex items-start gap-3 rounded-xl bg-white/[0.03] p-4"
                    >
                      <CircleCheck
                        size={18}
                        className="mt-0.5 shrink-0 text-[#b5ff65]"
                      />
                      <p className="text-sm leading-6 text-white">{item}</p>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <EmptyState
                icon={Award}
                title="No achievements extracted"
                description="Achievements explicitly mentioned in your resume will appear here."
              />
            )}
          </section>

          {/* Career Twin */}
          <section className="relative overflow-hidden rounded-3xl border border-violet-400/20 bg-gradient-to-r from-[#171327] via-[#14131d] to-[#10170f] p-6 md:p-8">
            <div className="absolute -right-10 -top-20 h-64 w-64 rounded-full bg-violet-500/10 blur-[80px]" />

            <div className="relative z-10 flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
              <div className="max-w-xl">
                <div className="mb-3 flex items-center gap-2 text-violet-300">
                  <Bot size={19} />
                  <span className="text-xs font-semibold uppercase tracking-[0.16em]">
                    The next generation of resumes
                  </span>
                </div>

                <h2 className="text-2xl font-semibold text-white">
                  Meet your AI Career Twin.
                </h2>

                <p className="mt-3 text-sm leading-7 text-[#9a9ba8]">
                  Let recruiters explore your professional journey through an
                  interactive avatar and resume-grounded conversation.
                </p>
              </div>

              <Link
                to="/career-twin"
                className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-[#171327] transition hover:bg-[#b5ff65]"
              >
                <MessageCircle size={17} />
                Open Career Twin
                <ArrowUpRight size={17} />
              </Link>
            </div>
          </section>

          {/* Shortcuts */}
          <section className="grid gap-4 lg:grid-cols-3">
            <Link
              to="/avatar-presentation"
              className="flex items-center gap-3 rounded-xl border border-[#a3e635]/15 bg-[#111512] p-4 transition hover:border-[#a3e635]/40"
            >
              <div className="rounded-xl bg-[#a3e635]/10 p-3 text-[#b5ff65]">
                <Sparkles size={20} />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-white">
                  Avatar Presentation
                </h3>
                <p className="text-xs text-[#858d83]">
                  Preview your digital introduction
                </p>
              </div>
              <ArrowRight size={18} className="text-[#b5ff65]" />
            </Link>

            <Link
              to="/share-profile"
              className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-4 transition hover:border-lime-300/40"
            >
              <div className="rounded-xl bg-violet-400/10 p-3 text-violet-300">
                <Share2 size={20} />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-white">
                  Share Digital Resume
                </h3>
                <p className="text-xs text-gray-400">
                  Share your professional profile
                </p>
              </div>
              <ArrowRight size={18} className="text-lime-300" />
            </Link>

            <Link
              to="/job-presentation"
              className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-4 transition hover:border-lime-300/40"
            >
              <div className="rounded-xl bg-lime-300/10 p-3 text-lime-300">
                <BriefcaseBusiness size={20} />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-white">
                  Job Presentation
                </h3>
                <p className="text-xs text-gray-400">
                  Prepare for a target role
                </p>
              </div>
              <ArrowRight size={18} className="text-lime-300" />
            </Link>
          </section>

          {/* Footer */}
          <footer className="flex flex-col justify-between gap-3 border-t border-white/[0.07] py-6 text-xs text-[#626a61] sm:flex-row">
            <p>
              © 2026 RECA_AI. Your Resume. Your Digital Identity.
            </p>
            <p className="flex items-center gap-2">
              <CircleCheck size={13} className="text-[#a3e635]" />
              Resume-powered dashboard
            </p>
          </footer>
        </div>
      </main>
    </div>
  );
}

export default Dashboard;
