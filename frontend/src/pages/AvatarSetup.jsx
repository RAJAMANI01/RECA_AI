
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Sparkles,
  UserRound,
  Languages,
  Mic2,
  Volume2,
  Fingerprint,
  ShieldCheck,
  RotateCcw,
  LoaderCircle,
} from "lucide-react";
import API from "../api";

const avatarOptions = [
  {
    id: "masculine",
    title: "Masculine",
    description: "A masculine-presenting digital avatar",
    icon: UserRound,
    gradient: "from-blue-500/30 to-indigo-500/10",
    accent: "text-blue-300",
  },
  {
    id: "feminine",
    title: "Feminine",
    description: "A feminine-presenting digital avatar",
    icon: UserRound,
    gradient: "from-pink-500/30 to-violet-500/10",
    accent: "text-pink-300",
  },
  {
    id: "neutral",
    title: "Gender-neutral",
    description: "A gender-neutral digital avatar",
    icon: Sparkles,
    gradient: "from-lime-400/30 to-emerald-500/10",
    accent: "text-lime-300",
  },
];

const languages = [
  "English",
  "Tamil",
  "Hindi",
  "Telugu",
  "Malayalam",
];

const voiceOptions = [
  {
    id: "professional",
    title: "Professional",
    description: "Clear, polished and business-like",
  },
  {
    id: "friendly",
    title: "Friendly",
    description: "Warm, approachable and conversational",
  },
  {
    id: "confident",
    title: "Confident",
    description: "Strong, clear and expressive",
  },
];

function AvatarSetup() {
  const [avatar, setAvatar] = useState("");
  const [language, setLanguage] = useState("English");
  const [voice, setVoice] = useState("professional");
  const [saved, setSaved] = useState(false);
  const [saving, setSaving] = useState(false);
  const [loadingPreferences, setLoadingPreferences] = useState(true);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const selectedAvatar = avatarOptions.find(
    (item) => item.id === avatar
  );

  // Load preferences from backend
  useEffect(() => {
    let cancelled = false;

    async function loadPreferences() {
      try {
        const user = JSON.parse(
          localStorage.getItem("recai_demo_user") || "null"
        );

        if (!user?.id) {
          throw new Error("Please log in again. User information is missing.");
        }

        const response = await API.get(
          `/avatar/preferences/${user.id}`
        );

        const preferences = response.data?.preferences;

        if (!cancelled && preferences) {
          setAvatar(preferences.avatar || "");
          setLanguage(preferences.language || "English");
          setVoice(preferences.voice || "professional");
        }
      } catch (err) {
        // A 404 means the user has not saved preferences yet.
        if (err.response?.status !== 404 && !cancelled) {
          setError(
            err.response?.data?.detail ||
            err.message ||
            "Unable to load avatar preferences."
          );
        }
      } finally {
        if (!cancelled) {
          setLoadingPreferences(false);
        }
      }
    }

    loadPreferences();

    return () => {
      cancelled = true;
    };
  }, []);

  async function handleSave() {
    if (!avatar) {
      setError("Please select an avatar presentation first.");
      setSaved(false);
      return;
    }

    const user = JSON.parse(
      localStorage.getItem("recai_demo_user") || "null"
    );

    if (!user?.id) {
      setError("User information is missing. Please log in again.");
      return;
    }

    try {
      setSaving(true);
      setError("");
      setSaved(false);

      const preferences = {
        user_id: user.id,
        avatar,
        language,
        voice,
      };

      const response = await API.post(
        "/avatar/preferences",
        preferences
      );

      const savedPreferences = response.data?.preferences;

      // Keep a local copy for the frontend presentation pages.
      localStorage.setItem(
        "recai_avatar_preferences",
        JSON.stringify({
          avatar: savedPreferences?.avatar || avatar,
          language: savedPreferences?.language || language,
          voice: savedPreferences?.voice || voice,
        })
      );

      setSaved(true);
      navigate("/dashboard");
    } catch (err) {
      console.error("Avatar preference save error:", err);

      setError(
        err.response?.data?.detail ||
        "Unable to save preferences. Check whether the backend is running."
      );
    } finally {
      setSaving(false);
    }
  }

  function handleReset() {
    setAvatar("");
    setLanguage("English");
    setVoice("professional");
    setSaved(false);
    setError("");
    localStorage.removeItem("recai_avatar_preferences");
  }

  return (
    <div className="min-h-screen overflow-hidden bg-[#090b0a] text-white">
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-lime-400/10 blur-[130px]" />
        <div className="absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-violet-500/10 blur-[130px]" />
      </div>

      <header className="relative z-10 border-b border-white/[0.07] bg-[#090b0a]/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-10">
          <Link to="/" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-lime-300 text-black">
              <Fingerprint size={23} />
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

          <Link
            to="/upload-resume"
            className="flex items-center gap-2 text-sm text-gray-400 transition hover:text-lime-300"
          >
            <ArrowLeft size={16} />
            Back
          </Link>
        </div>
      </header>

      <main className="relative z-10 mx-auto max-w-6xl px-6 py-12 sm:py-16">
        <div className="mx-auto max-w-2xl text-center">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-lime-300/20 bg-lime-300/[0.07] px-4 py-2">
            <Sparkles size={14} className="text-lime-300" />
            <span className="text-xs font-medium text-lime-200">
              PERSONALIZE YOUR CAREER TWIN
            </span>
          </div>

          <h2 className="text-4xl font-black tracking-tight sm:text-5xl">
            Meet your <span className="text-lime-300">digital self.</span>
          </h2>

          <p className="mt-5 text-sm leading-7 text-gray-400 sm:text-base">
            Choose how your professional identity should look and sound.
            Customize your avatar, preferred language, and narration style.
          </p>
        </div>

        <div className="mx-auto mt-12 flex max-w-xl items-center justify-center">
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-lime-300 text-black">
              <Check size={17} />
            </div>
            <span className="hidden text-xs text-lime-300 sm:block">Upload</span>
          </div>

          <div className="mx-3 h-px flex-1 bg-lime-300/40" />

          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-lime-300 text-black">
              <UserRound size={17} />
            </div>
            <span className="text-xs font-semibold text-lime-300">Avatar</span>
          </div>

          <div className="mx-3 h-px flex-1 bg-white/10" />

          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-gray-500">
              <Sparkles size={16} />
            </div>
            <span className="hidden text-xs text-gray-500 sm:block">
              Dashboard
            </span>
          </div>
        </div>

        {loadingPreferences && (
          <div className="mt-8 flex items-center justify-center gap-3 text-sm text-lime-300">
            <LoaderCircle size={18} className="animate-spin" />
            Loading your saved preferences...
          </div>
        )}

        <div className="mt-12 grid gap-7 lg:grid-cols-[1.5fr_0.9fr]">
          <div className="space-y-7">
            <section className="rounded-3xl border border-white/10 bg-[#111511]/90 p-6 sm:p-8">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="rounded-xl bg-lime-300/10 p-3">
                    <UserRound size={21} className="text-lime-300" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold">Choose your avatar</h3>
                    <p className="mt-1 text-xs text-gray-500">
                      Select your preferred presentation
                    </p>
                  </div>
                </div>
                <span className="rounded-full border border-white/10 px-3 py-1 text-[10px] text-gray-500">
                  STEP 01
                </span>
              </div>

              <div className="mt-7 grid gap-4 sm:grid-cols-3">
                {avatarOptions.map((option) => {
                  const Icon = option.icon;
                  const active = avatar === option.id;

                  return (
                    <button
                      key={option.id}
                      type="button"
                      disabled={loadingPreferences || saving}
                      onClick={() => {
                        setAvatar(option.id);
                        setSaved(false);
                        setError("");
                      }}
                      className={`relative rounded-2xl border p-4 text-left transition duration-300 hover:-translate-y-1 disabled:opacity-60 ${
                        active
                          ? "border-lime-300 bg-lime-300/[0.08]"
                          : "border-white/10 bg-white/[0.02] hover:border-white/25"
                      }`}
                    >
                      {active && (
                        <div className="absolute right-3 top-3 flex h-6 w-6 items-center justify-center rounded-full bg-lime-300 text-black">
                          <Check size={14} />
                        </div>
                      )}

                      <div className={`flex h-28 items-center justify-center rounded-xl bg-gradient-to-br ${option.gradient}`}>
                        <div className="flex h-16 w-16 items-center justify-center rounded-full border border-white/10 bg-black/20">
                          <Icon size={35} className={option.accent} />
                        </div>
                      </div>

                      <h4 className="mt-4 text-sm font-bold">{option.title}</h4>
                      <p className="mt-2 min-h-10 text-[11px] leading-5 text-gray-500">
                        {option.description}
                      </p>
                    </button>
                  );
                })}
              </div>
            </section>

            <section className="rounded-3xl border border-white/10 bg-[#111511]/90 p-6 sm:p-8">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-violet-400/10 p-3">
                  <Languages size={21} className="text-violet-300" />
                </div>
                <div>
                  <h3 className="text-lg font-bold">Preferred language</h3>
                  <p className="mt-1 text-xs text-gray-500">
                    Choose the language for your presentation
                  </p>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {languages.map((item) => (
                  <button
                    key={item}
                    type="button"
                    disabled={loadingPreferences || saving}
                    onClick={() => {
                      setLanguage(item);
                      setSaved(false);
                    }}
                    className={`rounded-xl border px-4 py-3 text-sm font-medium transition disabled:opacity-60 ${
                      language === item
                        ? "border-lime-300 bg-lime-300/10 text-lime-300"
                        : "border-white/10 bg-white/[0.02] text-gray-400 hover:border-white/25 hover:text-white"
                    }`}
                  >
                    <span className="flex items-center justify-center gap-2">
                      {language === item && <Check size={14} />}
                      {item}
                    </span>
                  </button>
                ))}
              </div>
            </section>

            <section className="rounded-3xl border border-white/10 bg-[#111511]/90 p-6 sm:p-8">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-cyan-400/10 p-3">
                  <Mic2 size={21} className="text-cyan-300" />
                </div>
                <div>
                  <h3 className="text-lg font-bold">Voice personality</h3>
                  <p className="mt-1 text-xs text-gray-500">
                    Select your preferred narration style
                  </p>
                </div>
              </div>

              <div className="mt-6 space-y-3">
                {voiceOptions.map((option) => (
                  <button
                    key={option.id}
                    type="button"
                    disabled={loadingPreferences || saving}
                    onClick={() => {
                      setVoice(option.id);
                      setSaved(false);
                    }}
                    className={`flex w-full items-center justify-between rounded-xl border p-4 text-left transition disabled:opacity-60 ${
                      voice === option.id
                        ? "border-lime-300/50 bg-lime-300/[0.06]"
                        : "border-white/10 bg-white/[0.02] hover:border-white/25"
                    }`}
                  >
                    <div>
                      <h4 className={`text-sm font-semibold ${voice === option.id ? "text-lime-300" : "text-white"}`}>
                        {option.title}
                      </h4>
                      <p className="mt-1 text-xs text-gray-500">
                        {option.description}
                      </p>
                    </div>

                    <div className={`flex h-7 w-7 items-center justify-center rounded-full border ${
                      voice === option.id
                        ? "border-lime-300 bg-lime-300 text-black"
                        : "border-white/20 text-transparent"
                    }`}>
                      <Check size={15} />
                    </div>
                  </button>
                ))}
              </div>
            </section>
          </div>

          <aside className="h-fit rounded-3xl border border-lime-300/20 bg-gradient-to-b from-[#192218] to-[#111511] p-6 sm:p-7 lg:sticky lg:top-8">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[10px] font-bold tracking-[0.2em] text-lime-300">
                  LIVE PREVIEW
                </p>
                <h3 className="mt-2 text-lg font-bold">Your digital identity</h3>
              </div>
              <Sparkles size={20} className="text-lime-300" />
            </div>

            <div className="relative mt-7 flex h-60 items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-[#26321f] to-[#151321]">
              <div className="absolute h-48 w-48 rounded-full border border-lime-300/10" />
              <div className="absolute h-36 w-36 rounded-full border border-lime-300/15" />

              {selectedAvatar ? (
                <div className="relative flex h-28 w-28 items-center justify-center rounded-full border border-lime-300/30 bg-[#29351f] shadow-[0_0_50px_rgba(163,230,53,0.15)]">
                  {(() => {
                    const Icon = selectedAvatar.icon;
                    return <Icon size={57} className={selectedAvatar.accent} />;
                  })()}
                </div>
              ) : (
                <div className="relative text-center">
                  <UserRound size={58} className="mx-auto text-gray-600" />
                  <p className="mt-4 text-xs text-gray-500">
                    Select an avatar to preview
                  </p>
                </div>
              )}

              <div className="absolute bottom-4 left-4 flex items-center gap-2 rounded-full border border-white/10 bg-black/40 px-3 py-2">
                <span className="h-2 w-2 rounded-full bg-lime-300" />
                <span className="text-[10px] text-gray-300">Preview mode</span>
              </div>
            </div>

            <div className="mt-6 space-y-4">
              <div className="flex items-center justify-between border-b border-white/[0.07] pb-3">
                <span className="text-xs text-gray-500">Avatar</span>
                <span className="text-xs font-semibold text-white">
                  {selectedAvatar?.title || "Not selected"}
                </span>
              </div>
              <div className="flex items-center justify-between border-b border-white/[0.07] pb-3">
                <span className="text-xs text-gray-500">Language</span>
                <span className="text-xs font-semibold text-white">{language}</span>
              </div>
              <div className="flex items-center justify-between border-b border-white/[0.07] pb-3">
                <span className="text-xs text-gray-500">Voice style</span>
                <span className="text-xs font-semibold text-white">
                  {voiceOptions.find((item) => item.id === voice)?.title}
                </span>
              </div>
            </div>

            <div className="mt-6 flex items-start gap-3 rounded-xl border border-white/[0.07] bg-black/20 p-4">
              <Volume2 size={18} className="mt-0.5 shrink-0 text-lime-300" />
              <p className="text-[11px] leading-5 text-gray-400">
                Voice generation and realistic avatar rendering are separate
                features. Your preferences are now saved in the RECA_AI database.
              </p>
            </div>

            <button
              type="button"
              onClick={handleReset}
              disabled={saving || loadingPreferences}
              className="mt-5 flex w-full items-center justify-center gap-2 text-xs text-gray-500 transition hover:text-white disabled:opacity-50"
            >
              <RotateCcw size={13} />
              Reset preferences
            </button>
          </aside>
        </div>

        {error && (
          <div className="mx-auto mt-7 flex max-w-3xl items-center gap-3 rounded-xl border border-red-400/20 bg-red-400/[0.06] p-4 text-sm text-red-300">
            {error}
          </div>
        )}

        {saved && (
          <div className="mx-auto mt-7 flex max-w-3xl items-start gap-3 rounded-xl border border-lime-300/20 bg-lime-300/[0.06] p-4">
            <Check size={19} className="mt-0.5 text-lime-300" />
            <div>
              <p className="text-sm font-semibold text-lime-200">
                Preferences saved successfully!
              </p>
              <p className="mt-1 text-xs leading-5 text-gray-400">
                Your selections have been saved in the RECA_AI database.
              </p>
            </div>
          </div>
        )}

        <div className="mx-auto mt-8 flex max-w-3xl flex-col-reverse items-center justify-between gap-5 sm:flex-row">
          <Link
            to="/upload-resume"
            className="flex items-center gap-2 text-sm text-gray-500 transition hover:text-white"
          >
            <ArrowLeft size={16} />
            Back to Resume
          </Link>

          <button
            type="button"
            onClick={handleSave}
            disabled={saving || loadingPreferences}
            className="flex w-full items-center justify-center gap-3 rounded-full bg-lime-300 px-9 py-4 font-bold text-black transition hover:-translate-y-1 hover:bg-lime-200 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
          >
            {saving ? (
              <>
                <LoaderCircle size={18} className="animate-spin" />
                Saving...
              </>
            ) : (
              <>
                Save Preferences
                <ArrowRight size={18} />
              </>
            )}
          </button>
        </div>

        <div className="mt-10 flex items-center justify-center gap-2 text-center text-xs text-gray-600">
          <ShieldCheck size={14} />
          Your avatar preferences are controlled by you.
        </div>
      </main>
    </div>
  );
}

export default AvatarSetup;
