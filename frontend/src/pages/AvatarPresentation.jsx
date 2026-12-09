import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  Sparkles,
  Save,
  RotateCcw,
  Play,
  Pause,
  UserRound,
  Mic,
  Globe,
  Volume2,
  LoaderCircle,
  CheckCircle2,
  AlertCircle,
  Settings2,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import API from "../api";

function AvatarPresentation() {
  const [preferences, setPreferences] = useState({
    avatar: "neutral",
    language: "English",
    voice: "professional",
    script: "",
  });

  const [script, setScript] = useState("");
  const [loadingSaved, setLoadingSaved] = useState(true);
  const [generating, setGenerating] = useState(false);
  const [saving, setSaving] = useState(false);
  const [isPreviewing, setIsPreviewing] = useState(false);

  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const currentUser = JSON.parse(
    localStorage.getItem("recai_demo_user") || "null"
  );

  const userId = currentUser?.id;

  const resumeId = localStorage.getItem("recai_resume_id");

  // Load saved avatar preferences and script from backend
  useEffect(() => {
    let cancelled = false;

    async function loadPreferences() {
      if (!userId) {
        setError("User information is unavailable. Please log in again.");
        setLoadingSaved(false);
        return;
      }

      try {
        setLoadingSaved(true);

        const response = await API.get(
          `/avatar/preferences/${userId}`
        );

        const savedPreferences = response.data?.preferences;

        if (!savedPreferences) {
          throw new Error("Avatar preferences were not found.");
        }

        if (!cancelled) {
          setPreferences(savedPreferences);
          setScript(savedPreferences.script || "");

          localStorage.setItem(
            "recai_avatar_preferences",
            JSON.stringify(savedPreferences)
          );
        }
      } catch (err) {
        console.error("Loading avatar preferences:", err);

        if (!cancelled) {
          const localPreferences = JSON.parse(
            localStorage.getItem("recai_avatar_preferences") || "null"
          );

          if (localPreferences) {
            setPreferences(localPreferences);
            setScript(localPreferences.script || "");
          }

          if (err.response?.status !== 404) {
            setError(
              err.response?.data?.detail ||
                "Unable to load saved avatar preferences."
            );
          }
        }
      } finally {
        if (!cancelled) {
          setLoadingSaved(false);
        }
      }
    }

    loadPreferences();

    return () => {
      cancelled = true;
    };
  }, [userId]);

  // Generate a new AI introduction
  async function generateScript() {
    if (!resumeId) {
      setError("No uploaded resume was found. Please upload your resume first.");
      return;
    }

    setGenerating(true);
    setError("");
    setSuccess("");
    setIsPreviewing(false);

    try {
      const response = await API.post(
        `/avatar/generate-script/${resumeId}`,
        {
          language: preferences.language || "English",
          voice: preferences.voice || "professional",
        }
      );

      const generatedScript = response.data?.script;

      if (!generatedScript) {
        throw new Error("The backend returned an empty script.");
      }

      setScript(generatedScript);

      const updatedPreferences = {
        ...preferences,
        script: generatedScript,
      };

      setPreferences(updatedPreferences);

      localStorage.setItem(
        "recai_avatar_preferences",
        JSON.stringify(updatedPreferences)
      );

      setSuccess("Your AI introduction was generated and saved successfully!");
    } catch (err) {
      console.error("Script generation error:", err);

      setError(
        err.response?.data?.detail ||
          err.message ||
          "Unable to generate your AI introduction."
      );
    } finally {
      setGenerating(false);
    }
  }

  // Save manually edited script to backend
  async function saveEditedScript() {
    if (!userId) {
      setError("Please log in again to save your script.");
      return;
    }

    const trimmedScript = script.trim();

    if (!trimmedScript) {
      setError("Your script cannot be empty.");
      return;
    }

    if (trimmedScript.length > 1500) {
      setError("Your script cannot exceed 1500 characters.");
      return;
    }

    setSaving(true);
    setError("");
    setSuccess("");

    try {
      const response = await API.post(
        `/avatar/save-script/${userId}`,
        {
          script: trimmedScript,
        }
      );

      const updatedPreferences = response.data?.preferences || {
        ...preferences,
        script: trimmedScript,
      };

      setPreferences(updatedPreferences);
      setScript(trimmedScript);

      localStorage.setItem(
        "recai_avatar_preferences",
        JSON.stringify(updatedPreferences)
      );

      setSuccess("Your edited introduction has been saved successfully!");
    } catch (err) {
      console.error("Saving edited script:", err);

      setError(
        err.response?.data?.detail ||
          "Unable to save your edited script. Please try again."
      );
    } finally {
      setSaving(false);
    }
  }

  // Restore the last saved script
  function resetScript() {
    setScript(preferences.script || "");
    setError("");
    setSuccess("Your last saved script has been restored.");
    setIsPreviewing(false);
  }

  function togglePreview() {
    if (!script.trim()) {
      setError("Generate or enter a script before starting the preview.");
      return;
    }

    setError("");
    setIsPreviewing((previous) => !previous);
  }

  const avatarLabel = {
    masculine: "Masculine Avatar",
    feminine: "Feminine Avatar",
    neutral: "Gender-neutral Avatar",
  };

  const voiceLabel = {
    professional: "Professional",
    friendly: "Friendly",
    confident: "Confident",
  };

  return (
    <div className="min-h-screen bg-[#080a08] text-white">
      {/* Background effects */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-40 left-1/4 h-96 w-96 rounded-full bg-lime-400/5 blur-[120px]" />
        <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-lime-400/5 blur-[120px]" />
      </div>

      {/* Header */}
      <header className="relative z-10 border-b border-white/10 bg-[#080a08]/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 md:px-8">
          <div className="flex items-center gap-4">
            <Link
              to="/dashboard"
              className="rounded-xl border border-white/10 p-2.5 text-gray-400 transition hover:border-lime-400/40 hover:text-lime-400"
            >
              <ArrowLeft size={19} />
            </Link>

            <div>
              <h1 className="text-xl font-bold tracking-tight">
                RECA<span className="text-lime-400">_AI</span>
              </h1>
              <p className="text-xs text-gray-500">
                AI Avatar Presentation Studio
              </p>
            </div>
          </div>

          <Link
            to="/avatar-setup"
            className="flex items-center gap-2 rounded-xl border border-white/10 px-4 py-2.5 text-sm text-gray-300 transition hover:border-lime-400/40 hover:text-lime-400"
          >
            <Settings2 size={16} />
            <span className="hidden sm:inline">Avatar Settings</span>
          </Link>
        </div>
      </header>

      <main className="relative z-10 mx-auto max-w-7xl px-5 py-10 md:px-8">
        {/* Page heading */}
        <div className="mb-10">
          <div className="mb-3 flex items-center gap-2 text-sm font-medium text-lime-400">
            <Sparkles size={16} />
            AI-POWERED PRESENTATION
          </div>

          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
            Meet Your Career Avatar
          </h2>

          <p className="mt-3 max-w-2xl text-sm leading-6 text-gray-400 md:text-base">
            Create a personalized introduction based on your uploaded resume.
            Generate, edit and save your introduction.
          </p>
        </div>

        {/* Status messages */}
        <AnimatePresence>
          {success && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="mb-5 flex items-start gap-3 rounded-xl border border-lime-400/20 bg-lime-400/10 p-4 text-sm text-lime-300"
            >
              <CheckCircle2 size={19} className="mt-0.5 shrink-0" />
              <span>{success}</span>
            </motion.div>
          )}

          {error && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="mb-5 flex items-start gap-3 rounded-xl border border-red-400/20 bg-red-400/10 p-4 text-sm text-red-300"
            >
              <AlertCircle size={19} className="mt-0.5 shrink-0" />
              <span>{error}</span>
            </motion.div>
          )}
        </AnimatePresence>

        {loadingSaved ? (
          <div className="flex min-h-[350px] items-center justify-center">
            <div className="text-center">
              <LoaderCircle
                size={35}
                className="mx-auto animate-spin text-lime-400"
              />
              <p className="mt-4 text-sm text-gray-400">
                Loading your saved avatar preferences...
              </p>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-7 lg:grid-cols-5">
            {/* Avatar preview panel */}
            <section className="lg:col-span-2">
              <div className="h-full rounded-3xl border border-white/10 bg-[#101310] p-6">
                <div className="mb-6 flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold">Avatar Preview</h3>
                    <p className="mt-1 text-xs text-gray-500">
                      Your selected avatar style
                    </p>
                  </div>

                  <span className="rounded-full border border-lime-400/20 bg-lime-400/10 px-3 py-1 text-xs text-lime-400">
                    Preview Mode
                  </span>
                </div>

                <div className="relative flex min-h-[300px] items-center justify-center overflow-hidden rounded-2xl border border-white/5 bg-gradient-to-b from-[#1b2118] to-[#0b0d0b]">
                  <div className="absolute h-56 w-56 rounded-full bg-lime-400/10 blur-3xl" />

                  <motion.div
                    animate={
                      isPreviewing
                        ? { scale: [1, 1.04, 1], y: [0, -5, 0] }
                        : { scale: 1, y: 0 }
                    }
                    transition={{
                      duration: 2,
                      repeat: isPreviewing ? Infinity : 0,
                    }}
                    className="relative flex h-40 w-40 items-center justify-center rounded-full border border-lime-400/30 bg-[#171d14] shadow-[0_0_60px_rgba(163,230,53,0.12)]"
                  >
                    <div className="absolute inset-3 rounded-full border border-lime-400/10" />
                    <UserRound size={76} className="text-lime-400" />
                  </motion.div>

                  {isPreviewing && (
                    <div className="absolute bottom-5 flex items-center gap-2 rounded-full border border-lime-400/20 bg-black/60 px-4 py-2 text-xs text-lime-300">
                      <span className="h-2 w-2 animate-pulse rounded-full bg-lime-400" />
                      Visual preview active
                    </div>
                  )}
                </div>

                <div className="mt-5">
                  <h4 className="text-center text-lg font-semibold">
                    {avatarLabel[preferences.avatar] || "Selected Avatar"}
                  </h4>

                  <p className="mt-1 text-center text-xs text-gray-500">
                    RECA_AI Digital Career Identity
                  </p>
                </div>

                <button
                  onClick={togglePreview}
                  className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-lime-400 py-3.5 font-semibold text-black transition hover:bg-lime-300"
                >
                  {isPreviewing ? (
                    <>
                      <Pause size={17} />
                      Stop Preview
                    </>
                  ) : (
                    <>
                      <Play size={17} />
                      Start Visual Preview
                    </>
                  )}
                </button>

                <p className="mt-3 text-center text-xs leading-5 text-gray-500">
                  This is a visual animation preview only. It does not generate
                  avatar video or audio.
                </p>
              </div>
            </section>

            {/* Script editor panel */}
            <section className="lg:col-span-3">
              <div className="rounded-3xl border border-white/10 bg-[#101310] p-6 md:p-8">
                <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <h3 className="text-xl font-semibold">
                      Your AI Introduction
                    </h3>
                    <p className="mt-1 text-sm text-gray-500">
                      Generated using your uploaded resume
                    </p>
                  </div>

                  <div className="flex items-center gap-2 rounded-full border border-lime-400/20 bg-lime-400/10 px-3 py-1.5 text-xs text-lime-400">
                    <Sparkles size={14} />
                    AI Script
                  </div>
                </div>

                {/* Preferences */}
                <div className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
                  <div className="rounded-xl border border-white/5 bg-[#171b17] p-4">
                    <UserRound size={17} className="mb-2 text-lime-400" />
                    <p className="text-xs text-gray-500">Avatar</p>
                    <p className="mt-1 text-sm font-medium capitalize">
                      {preferences.avatar || "Neutral"}
                    </p>
                  </div>

                  <div className="rounded-xl border border-white/5 bg-[#171b17] p-4">
                    <Globe size={17} className="mb-2 text-lime-400" />
                    <p className="text-xs text-gray-500">Language</p>
                    <p className="mt-1 text-sm font-medium">
                      {preferences.language || "English"}
                    </p>
                  </div>

                  <div className="rounded-xl border border-white/5 bg-[#171b17] p-4">
                    <Volume2 size={17} className="mb-2 text-lime-400" />
                    <p className="text-xs text-gray-500">Voice Style</p>
                    <p className="mt-1 text-sm font-medium capitalize">
                      {voiceLabel[preferences.voice] || preferences.voice}
                    </p>
                  </div>
                </div>

                {/* Script editor */}
                <div>
                  <div className="mb-3 flex items-center justify-between">
                    <label className="text-sm font-medium text-gray-300">
                      Introduction Script
                    </label>

                    <span
                      className={`text-xs ${
                        script.length > 1500
                          ? "text-red-400"
                          : "text-gray-500"
                      }`}
                    >
                      {script.length}/1500
                    </span>
                  </div>

                  <textarea
                    value={script}
                    onChange={(e) => {
                      setScript(e.target.value);
                      setSuccess("");
                      setError("");
                    }}
                    maxLength={1500}
                    rows={12}
                    placeholder="Your AI-generated introduction will appear here. Click Generate AI Script to create one based on your resume..."
                    className="w-full resize-y rounded-2xl border border-white/10 bg-[#090c09] p-5 text-sm leading-7 text-gray-200 outline-none transition placeholder:text-gray-600 focus:border-lime-400/50"
                  />

                  <p className="mt-2 text-xs text-gray-500">
                    You can edit the introduction. Click Save Edited Script to
                    store your changes in the backend.
                  </p>
                </div>

                {/* Action buttons */}
                <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  <button
                    onClick={generateScript}
                    disabled={generating || saving}
                    className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-lime-400 px-5 py-3.5 text-sm font-semibold text-black transition hover:bg-lime-300 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {generating ? (
                      <>
                        <LoaderCircle size={17} className="animate-spin" />
                        Generating...
                      </>
                    ) : (
                      <>
                        <Sparkles size={17} />
                        Generate AI Script
                      </>
                    )}
                  </button>

                  <button
                    onClick={saveEditedScript}
                    disabled={saving || generating || !script.trim()}
                    className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-lime-400/40 bg-lime-400/10 px-5 py-3.5 text-sm font-semibold text-lime-300 transition hover:bg-lime-400/20 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {saving ? (
                      <>
                        <LoaderCircle size={17} className="animate-spin" />
                        Saving...
                      </>
                    ) : (
                      <>
                        <Save size={17} />
                        Save Edited Script
                      </>
                    )}
                  </button>

                  <button
                    onClick={resetScript}
                    disabled={generating || saving}
                    className="flex items-center justify-center gap-2 rounded-xl border border-white/10 px-5 py-3.5 text-sm text-gray-400 transition hover:border-white/20 hover:text-white disabled:opacity-50"
                  >
                    <RotateCcw size={16} />
                    Restore Saved
                  </button>
                </div>

                <div className="mt-7 rounded-xl border border-white/5 bg-[#171b17] p-4">
                  <div className="flex items-start gap-3">
                    <Mic size={18} className="mt-0.5 shrink-0 text-lime-400" />

                    <div>
                      <h4 className="text-sm font-medium text-gray-200">
                        About your introduction
                      </h4>
                      <p className="mt-1 text-xs leading-6 text-gray-500">
                        The AI script is generated from your uploaded resume.
                        RECA_AI is designed not to invent qualifications,
                        projects or experience. Review the script before
                        sharing it.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </div>
        )}
      </main>
    </div>
  );
}

export default AvatarPresentation;