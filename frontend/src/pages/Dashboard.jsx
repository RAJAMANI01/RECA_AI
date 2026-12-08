import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API, { getStoredUser, getStoredResumeId } from "../api";
import {
  LayoutDashboard,
  GraduationCap,
  Code2,
  FolderKanban,
  BriefcaseBusiness,
  Settings,
  Search,
  Bell,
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
  ExternalLink,
  MapPin,
  Mic2,
  Languages,
  Pencil,
  CircleCheck,
  MessageCircle,
  Share2,
} from "lucide-react";

const navigation = [
  { label: "Overview", icon: LayoutDashboard, id: "overview" },
  { label: "Education", icon: GraduationCap, id: "education" },
  { label: "Skills", icon: Code2, id: "skills" },
  { label: "Projects", icon: FolderKanban, id: "projects" },
  { label: "Experience", icon: BriefcaseBusiness, id: "experience" },
];

const skills = [
  { name: "Python", level: 85, category: "Programming" },
  { name: "Java", level: 75, category: "Programming" },
  { name: "JavaScript", level: 80, category: "Web Development" },
  { name: "React", level: 70, category: "Web Development" },
  { name: "SQL", level: 78, category: "Database" },
];

const projects = [
  {
    name: "Social Media Sentiment Analysis",
    description:
      "A machine learning project that classifies social media text into sentiment categories.",
    tags: ["Python", "Machine Learning", "NLP"],
    icon: TrendingUp,
    color: "lime",
  },
  {
    name: "TechScope",
    description:
      "A company intelligence and career discovery platform for job seekers.",
    tags: ["Next.js", "Node.js", "PostgreSQL"],
    icon: Code2,
    color: "violet",
  },
];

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

function Dashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("overview");
  const [preferences, setPreferences] = useState(null);
  const [resume, setResume] = useState(null);

  const user = getStoredUser();

  useEffect(() => {
    async function loadDashboardData() {
      try {
        const { data } = await API.get(`/avatar/preferences/${user?.id || 1}`);
        if (data?.preferences) {
          setPreferences(data.preferences);
          localStorage.setItem(
            "recai_avatar_preferences",
            JSON.stringify(data.preferences)
          );
        }
      } catch {
        try {
          const saved = localStorage.getItem("recai_avatar_preferences");
          if (saved) {
            setPreferences(JSON.parse(saved));
          }
        } catch {
          setPreferences(null);
        }
      }

      try {
        const storedId = getStoredResumeId();
        const endpoint = storedId
          ? `/resume/${storedId}`
          : `/resume/latest${user?.id ? `?user_id=${user.id}` : ""}`;
        const { data } = await API.get(endpoint);
        if (data?.resume) {
          setResume(data.resume);
          localStorage.setItem("recai_resume_id", String(data.resume.id));
        }
      } catch {
        setResume(null);
      }
    }

    loadDashboardData();
  }, []);

  const resumeData = resume?.resume_data || null;

  const displaySkills =
    resumeData?.skills?.length > 0
      ? resumeData.skills.map((name, idx) => ({
          name,
          level: Math.max(70, 92 - (idx % 5) * 4),
          category: "Verified from Resume",
        }))
      : skills;

  const displayProjects =
    resumeData?.projects?.length > 0
      ? resumeData.projects.map((p, idx) => ({
          name: p.name || "Untitled Project",
          description: p.description || "",
          tags: p.technologies || [],
          icon: idx % 2 === 0 ? TrendingUp : Code2,
          color: idx % 2 === 0 ? "lime" : "violet",
        }))
      : projects;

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
            <button
              onClick={() => navigateToSection("skills")}
              className="hidden items-center gap-2 rounded-xl border border-white/[0.08] bg-[#111512] px-3 py-2 text-xs text-[#929991] transition hover:border-[#a3e635]/30 sm:flex"
            >
              <Search size={15} />
              Explore skills
            </button>

            <button
              title="No new notifications"
              className="relative rounded-xl border border-white/[0.08] p-2.5 text-[#929991] hover:text-white"
            >
              <Bell size={18} />
            </button>

            <div className="flex h-9 w-9 items-center justify-center rounded-full border border-[#a3e635]/30 bg-[#a3e635]/10 text-sm font-bold text-[#b5ff65]">
              {(resumeData?.full_name || user?.name || "R")
                .charAt(0)
                .toUpperCase()}
            </div>
          </div>
        </header>

        <div className="mx-auto max-w-[1500px] space-y-9 p-5 md:p-8">
          {/* Welcome */}
          <section id="overview" className="scroll-mt-24">
            <div className="relative overflow-hidden rounded-3xl border border-[#a3e635]/15 bg-gradient-to-br from-[#151d14] via-[#111512] to-[#171127] p-6 md:p-9">
              <div className="pointer-events-none absolute -right-20 -top-28 h-72 w-72 rounded-full bg-[#a3e635]/10 blur-[90px]" />

              <div className="pointer-events-none absolute bottom-[-100px] right-[25%] h-60 w-60 rounded-full bg-violet-500/10 blur-[90px]" />

              <div className="relative z-10 flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
                <div className="max-w-2xl">
                  <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#a3e635]/20 bg-[#a3e635]/10 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.15em] text-[#b5ff65]">
                    <Sparkles size={13} />
                    Your professional space
                  </div>

                  <h2 className="text-3xl font-semibold leading-tight tracking-tight text-white md:text-4xl">
                    Build your career.
                    <br />
                    <span className="text-[#b5ff65]">
                      Show your potential.
                    </span>
                  </h2>

                  <p className="mt-4 max-w-lg text-sm leading-7 text-[#a0a99e]">
                    Your skills, projects and achievements deserve more than a
                    traditional resume. Create your interactive digital
                    professional identity with RECA_AI.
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

                {/* Avatar preview */}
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
              value={resume ? "Analyzed" : "Pending"}
              note={resume ? resume.filename : "Resume analysis not connected"}
              accent="text-[#b5ff65]"
            />

            <StatCard
              icon={Code2}
              label="Skills Added"
              value={String(displaySkills.length).padStart(2, "0")}
              note={
                resume
                  ? "Extracted from your resume"
                  : "Illustrative dashboard data"
              }
              accent="text-violet-400"
            />

            <StatCard
              icon={FolderKanban}
              label="Projects"
              value={String(displayProjects.length).padStart(2, "0")}
              note={
                resume
                  ? "Extracted from your resume"
                  : "Illustrative dashboard data"
              }
              accent="text-sky-400"
            />

            <StatCard
              icon={TrendingUp}
              label="Profile Status"
              value={resume ? "Active" : "Setup"}
              note={
                resume
                  ? "Verified digital identity ready"
                  : "Complete your professional profile"
              }
              accent="text-orange-300"
            />
          </section>

          {/* Professional profile and preferences */}
          <section className="grid gap-5 xl:grid-cols-3">
            <div className="rounded-2xl border border-white/[0.07] bg-[#111512] p-6 xl:col-span-2">
              <SectionHeading
                title="Professional Profile"
                subtitle="Your digital identity at a glance"
                action={
                  <span className="rounded-full border border-orange-400/20 bg-orange-400/10 px-3 py-1 text-[10px] text-orange-300">
                    {resume ? "Verified Resume" : "Awaiting resume analysis"}
                  </span>
                }
              />

              <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl border border-[#a3e635]/20 bg-[#a3e635]/10">
                  <UserRound size={38} className="text-[#b5ff65]" />
                </div>

                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-white">
                    {resumeData?.full_name || user?.name || "Your Name"}
                  </h3>

                  <p className="mt-1 text-sm text-[#929991]">
                    {resumeData?.professional_summary ||
                      "Add your professional headline"}
                  </p>

                  <div className="mt-3 flex flex-wrap gap-3 text-xs text-[#858d83]">
                    <span className="flex items-center gap-1.5">
                      <MapPin size={13} />
                      {resumeData?.email || "Location not added"}
                    </span>

                    <span className="flex items-center gap-1.5">
                      <GraduationCap size={14} />
                      {resumeData?.education?.[0]?.degree ||
                        "Education pending"}
                    </span>
                  </div>
                </div>

                <Link
                  to="/upload-resume"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#a3e635]/20 px-4 py-2.5 text-xs font-semibold text-[#b5ff65] hover:bg-[#a3e635]/10"
                >
                  <Plus size={15} />
                  Upload resume
                </Link>
              </div>

              <div className="mt-6 rounded-xl border border-dashed border-white/10 bg-black/20 p-5">
                <div className="flex items-center gap-3">
                  <div className="rounded-lg bg-white/[0.05] p-2 text-[#929991]">
                    <FileText size={18} />
                  </div>

                  <div>
                    <p className="text-sm font-medium text-white">
                      {resume
                        ? `Active resume: ${resume.filename}`
                        : "Your profile is waiting"}
                    </p>

                    <p className="mt-1 text-xs text-[#777f76]">
                      {resume
                        ? "Your verified resume data is connected to your dashboard and Career Twin."
                        : "Upload a resume to start building your profile."}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Preferences */}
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
              subtitle="Your academic background"
              action={
                <button
                  onClick={() =>
                    alert("Education editing will be connected later.")
                  }
                  className="flex items-center gap-2 text-xs font-semibold text-[#b5ff65]"
                >
                  <Plus size={15} />
                  Add education
                </button>
              }
            />

            <div className="rounded-2xl border border-white/[0.07] bg-[#111512] p-6">
              {resumeData?.education?.length > 0 ? (
                <div className="space-y-4">
                  {resumeData.education.map((edu, idx) => (
                    <div key={idx} className="flex items-start gap-4">
                      <div className="rounded-xl bg-violet-400/10 p-3 text-violet-300">
                        <GraduationCap size={22} />
                      </div>
                      <div>
                        <h3 className="font-semibold text-white">
                          {edu.degree || "Degree"}
                        </h3>
                        <p className="mt-1 text-sm text-[#858d83]">
                          {edu.institution}
                          {edu.graduation_year
                            ? ` · ${edu.graduation_year}`
                            : ""}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="flex items-start gap-4">
                  <div className="rounded-xl bg-violet-400/10 p-3 text-violet-300">
                    <GraduationCap size={22} />
                  </div>

                  <div>
                    <h3 className="font-semibold text-white">
                      Education details pending
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-[#858d83]">
                      Your degree, institution, graduation year and academic
                      achievements will appear here after your profile is
                      completed.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </section>

          {/* Skills */}
          <section id="skills" className="scroll-mt-24">
            <SectionHeading
              title="Skills & Expertise"
              subtitle={
                resume
                  ? "Verified skills extracted from your uploaded resume"
                  : "Illustrative sample skills — replace with verified profile data"
              }
              action={
                <button
                  onClick={() =>
                    alert("Skill editing will be connected later.")
                  }
                  className="flex items-center gap-2 text-xs font-semibold text-[#b5ff65]"
                >
                  <Plus size={15} />
                  Add skill
                </button>
              }
            />

            <div className="grid gap-5 lg:grid-cols-2">
              <div className="rounded-2xl border border-white/[0.07] bg-[#111512] p-6">
                <div className="mb-6 flex items-center justify-between">
                  <h3 className="text-sm font-semibold text-white">
                    Technical Skills
                  </h3>

                  <span className="text-[10px] text-[#737b72]">
                    {resume ? "Verified" : "Demo values"}
                  </span>
                </div>

                <div className="space-y-6">
                  {displaySkills.map((skill) => (
                    <div key={skill.name}>
                      <div className="mb-2 flex items-center justify-between">
                        <div>
                          <p className="text-sm font-medium text-white">
                            {skill.name}
                          </p>

                          <p className="mt-0.5 text-[10px] text-[#737b72]">
                            {skill.category}
                          </p>
                        </div>

                        <span className="text-xs font-semibold text-[#b5ff65]">
                          {skill.level}%
                        </span>
                      </div>

                      <div className="h-1.5 overflow-hidden rounded-full bg-white/[0.06]">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-[#84cc16] to-[#b5ff65]"
                          style={{ width: `${skill.level}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-white/[0.07] bg-[#111512] p-6">
                <h3 className="text-sm font-semibold text-white">
                  Skill Categories
                </h3>

                <p className="mt-1 text-xs text-[#737b72]">
                  Example categories for your future profile
                </p>

                <div className="mt-6 flex flex-wrap gap-3">
                  {[
                    ["Programming", "bg-[#a3e635]/10 text-[#b5ff65]"],
                    ["Frontend", "bg-violet-400/10 text-violet-300"],
                    ["Backend", "bg-sky-400/10 text-sky-300"],
                    ["Database", "bg-orange-400/10 text-orange-300"],
                    ["AI / ML", "bg-pink-400/10 text-pink-300"],
                    ["Cloud", "bg-cyan-400/10 text-cyan-300"],
                  ].map(([name, style]) => (
                    <span
                      key={name}
                      className={`rounded-xl px-4 py-3 text-xs font-medium ${style}`}
                    >
                      {name}
                    </span>
                  ))}
                </div>

                <div className="mt-8 rounded-xl border border-white/[0.06] bg-black/20 p-4">
                  <div className="flex items-center gap-2 text-[#b5ff65]">
                    <Sparkles size={16} />
                    <p className="text-xs font-semibold">AI Skill Insights</p>
                  </div>

                  <p className="mt-2 text-xs leading-6 text-[#858d83]">
                    Once resume analysis is connected, RECA_AI can help
                    organize your skills and explain which resume evidence
                    supports each one.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Projects */}
          <section id="projects" className="scroll-mt-24">
            <SectionHeading
              title="Featured Projects"
              subtitle={
                resume
                  ? "Projects extracted from your resume"
                  : "Example projects shown for dashboard layout"
              }
              action={
                <button
                  onClick={() =>
                    alert("Project editing will be connected later.")
                  }
                  className="flex items-center gap-2 text-xs font-semibold text-[#b5ff65]"
                >
                  <Plus size={15} />
                  Add project
                </button>
              }
            />

            <div className="grid gap-5 xl:grid-cols-2">
              {displayProjects.map((project) => {
                const Icon = project.icon;

                return (
                  <div
                    key={project.name}
                    className="group rounded-2xl border border-white/[0.07] bg-[#111512] p-6 transition hover:-translate-y-1 hover:border-[#a3e635]/25"
                  >
                    <div className="flex items-start justify-between">
                      <div
                        className={`rounded-xl p-3 ${
                          project.color === "lime"
                            ? "bg-[#a3e635]/10 text-[#b5ff65]"
                            : "bg-violet-400/10 text-violet-300"
                        }`}
                      >
                        <Icon size={22} />
                      </div>

                      <span className="rounded-full border border-white/[0.07] px-3 py-1 text-[10px] text-[#777f76]">
                        {resume ? "Verified project" : "Demo project"}
                      </span>
                    </div>

                    <h3 className="mt-5 text-lg font-semibold text-white">
                      {project.name}
                    </h3>

                    <p className="mt-2 min-h-12 text-sm leading-6 text-[#858d83]">
                      {project.description}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-lg bg-white/[0.05] px-3 py-1.5 text-[10px] text-[#a5ada3]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="mt-6 flex items-center justify-between border-t border-white/[0.06] pt-4">
                      <span className="text-xs text-[#737b72]">
                        Project overview
                      </span>

                      <ExternalLink
                        size={16}
                        className="text-[#929991] transition group-hover:text-[#b5ff65]"
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Experience */}
          <section id="experience" className="scroll-mt-24">
            <SectionHeading
              title="Experience"
              subtitle="Your internships and professional journey"
              action={
                <button
                  onClick={() =>
                    alert("Experience editing will be connected later.")
                  }
                  className="flex items-center gap-2 text-xs font-semibold text-[#b5ff65]"
                >
                  <Plus size={15} />
                  Add experience
                </button>
              }
            />

            <div className="rounded-2xl border border-white/[0.07] bg-[#111512] p-6">
              {resumeData?.internships?.length > 0 ? (
                <div className="space-y-4">
                  {resumeData.internships.map((exp, idx) => (
                    <div key={idx} className="flex items-start gap-4">
                      <div className="rounded-xl bg-sky-400/10 p-3 text-sky-300">
                        <BriefcaseBusiness size={22} />
                      </div>
                      <div>
                        <h3 className="font-semibold text-white">
                          {exp.role || "Role"}
                          {exp.company ? ` · ${exp.company}` : ""}
                        </h3>
                        {exp.duration && (
                          <p className="mt-0.5 text-xs text-[#b5ff65]">
                            {exp.duration}
                          </p>
                        )}
                        <p className="mt-2 text-sm leading-6 text-[#858d83]">
                          {exp.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="flex items-start gap-4">
                  <div className="rounded-xl bg-sky-400/10 p-3 text-sky-300">
                    <BriefcaseBusiness size={22} />
                  </div>

                  <div>
                    <h3 className="font-semibold text-white">
                      Experience details pending
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-[#858d83]">
                      Add your internship roles, organization names,
                      responsibilities and achievements to build your
                      professional timeline.
                    </p>
                  </div>
                </div>
              )}
            </div>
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
                  Experience a new way to present your professional journey
                  with an interactive avatar and recruiter-focused
                  conversation.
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

          {/* Presentation and profile shortcuts */}
          <section className="grid gap-4 lg:grid-cols-3">
            <Link
              to="/avatar-presentation"
              className="flex items-center gap-3 rounded-xl border border-[#a3e635]/15 bg-[#111512] p-4 transition hover:border-[#a3e635]/40 hover:bg-[#a3e635]/[0.04]"
            >
              <div className="rounded-xl bg-[#a3e635]/10 p-3 text-[#b5ff65]">
                <Sparkles size={20} />
              </div>

              <div className="flex-1">
                <h3 className="font-semibold text-white">
                  Avatar Presentation Studio
                </h3>
                <p className="text-xs text-[#858d83]">
                  Preview your digital introduction
                </p>
              </div>

              <ArrowRight size={18} className="text-[#b5ff65]" />
            </Link>

            <Link
              to="/share-profile"
              className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-4 transition hover:border-lime-300/40 hover:bg-lime-300/5"
            >
              <div className="rounded-xl bg-violet-400/10 p-3 text-violet-300">
                <Share2 size={20} />
              </div>

              <div className="flex-1">
                <h3 className="font-semibold text-white">
                  Share Digital Resume
                </h3>
                <p className="text-xs text-gray-400">
                  Create and share your professional profile
                </p>
              </div>

              <ArrowRight size={18} className="text-lime-300" />
            </Link>

            <Link
              to="/job-presentation"
              className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-4 transition hover:border-lime-300/40 hover:bg-lime-300/5"
            >
              <div className="rounded-xl bg-lime-300/10 p-3 text-lime-300">
                <BriefcaseBusiness size={20} />
              </div>

              <div className="flex-1">
                <h3 className="font-semibold text-white">
                  Job-Specific Presentation
                </h3>
                <p className="text-xs text-gray-400">
                  Prepare your profile for a target role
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
              Frontend development preview
            </p>
          </footer>
        </div>
      </main>
    </div>
  );
}

export default Dashboard;