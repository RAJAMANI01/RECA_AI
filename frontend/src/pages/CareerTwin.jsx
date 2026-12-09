
import { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  Sparkles,
  Bot,
  Send,
  UserRound,
  BriefcaseBusiness,
  GraduationCap,
  Code2,
  FolderKanban,
  ShieldCheck,
  MessageCircle,
  RotateCcw,
  Info,
  AlertCircle,
  LoaderCircle,
  FileText,
  CheckCircle2,
} from "lucide-react";
import { motion } from "framer-motion";
import API from "../api";

const suggestions = [
  "Tell me about your professional background.",
  "What technical skills do you have?",
  "Can you explain your projects?",
  "What education details are in the resume?",
  "What internship experience is documented?",
];

const initialMessage = {
  id: 1,
  role: "assistant",
  text: "Hello! I'm your RECA_AI Career Twin. I can answer recruiter questions using information extracted from your uploaded resume. Ask me about your education, skills, projects, or experience.",
  evidence: [],
  insufficient_information: false,
  isWelcome: true,
};

function getSavedResumeId() {
  try {
    const storedId = localStorage.getItem("recai_resume_id");
    const parsedId = Number(storedId);

    return Number.isInteger(parsedId) && parsedId > 0
      ? parsedId
      : null;
  } catch {
    return null;
  }
}

function CareerTwin() {
  const [messages, setMessages] = useState([initialMessage]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [resumeId] = useState(getSavedResumeId);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  async function sendMessage(text = input) {
    const question = text.trim();

    if (!question || isTyping) return;

    if (!resumeId) {
      setMessages((previous) => [
        ...previous,
        {
          id: Date.now(),
          role: "user",
          text: question,
        },
        {
          id: Date.now() + 1,
          role: "assistant",
          text: "I couldn't find your uploaded resume ID. Please return to the dashboard and upload your resume again before starting a Career Twin conversation.",
          evidence: [],
          error: true,
        },
      ]);

      setInput("");
      return;
    }

    const userMessage = {
      id: Date.now(),
      role: "user",
      text: question,
    };

    setMessages((previous) => [...previous, userMessage]);
    setInput("");
    setIsTyping(true);

    try {
      const response = await API.post(
        `/career-twin/${resumeId}`,
        { question }
      );

      const result = response.data;

      const assistantMessage = {
        id: Date.now() + 1,
        role: "assistant",
        text: result.answer || "The AI did not return an answer.",
        evidence: Array.isArray(result.evidence)
          ? result.evidence
          : [],
        insufficient_information:
          Boolean(result.insufficient_information),
      };

      setMessages((previous) => [
        ...previous,
        assistantMessage,
      ]);
    } catch (error) {
      console.error("Career Twin API error:", error);

      let errorMessage =
        "Unable to generate an answer right now. Please try again.";

      if (!error.response) {
        errorMessage =
          "Cannot connect to the RECA_AI backend. Please check that your FastAPI server is running at http://127.0.0.1:8000.";
      } else if (error.response.status === 404) {
        errorMessage =
          "The uploaded resume could not be found. Please upload your resume again from the dashboard.";
      } else if (error.response.status === 502) {
        errorMessage =
          "The AI service could not generate a response. Check your backend terminal and Gemini API configuration, then try again.";
      } else if (error.response.status === 422) {
        errorMessage =
          "The question could not be processed. Please enter a valid question.";
      } else if (error.response.data?.detail) {
        errorMessage = error.response.data.detail;
      }

      setMessages((previous) => [
        ...previous,
        {
          id: Date.now() + 1,
          role: "assistant",
          text: errorMessage,
          evidence: [],
          error: true,
        },
      ]);
    } finally {
      setIsTyping(false);
    }
  }

  function resetChat() {
    setMessages([initialMessage]);
    setInput("");
    setIsTyping(false);
  }

  function handleKeyDown(event) {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      sendMessage();
    }
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#090b0a] text-white">

      {/* Header */}
      <header className="sticky top-0 z-30 flex h-[72px] items-center justify-between border-b border-white/[0.07] bg-[#090b0a]/95 px-5 backdrop-blur-xl md:px-8">
        <Link
          to="/dashboard"
          className="flex items-center gap-2 text-sm text-[#b5ff65] transition hover:text-white"
        >
          <ArrowLeft size={18} />
          <span className="hidden sm:inline">Dashboard</span>
        </Link>

        <Link to="/" className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#a3e635] text-black">
            <Sparkles size={17} />
          </div>
          <span className="font-bold">
            RECA<span className="text-[#a3e635]">_AI</span>
          </span>
        </Link>

        <button
          onClick={resetChat}
          className="flex items-center gap-2 rounded-xl border border-white/10 px-3 py-2 text-xs text-[#929991] transition hover:border-[#a3e635]/30 hover:text-white"
        >
          <RotateCcw size={14} />
          <span className="hidden sm:inline">New chat</span>
        </button>
      </header>

      <div className="mx-auto flex w-full max-w-[1500px] flex-1 flex-col lg:flex-row">

        {/* Left information panel */}
        <aside className="hidden w-[310px] shrink-0 border-r border-white/[0.07] p-6 lg:block">

          <div className="rounded-2xl border border-[#a3e635]/15 bg-gradient-to-br from-[#151d14] to-[#111512] p-5">

            <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#a3e635]/20 bg-[#a3e635]/10">
              <Bot size={30} className="text-[#b5ff65]" />
            </div>

            <h2 className="mt-5 text-lg font-semibold">
              Your Career Twin
            </h2>

            <p className="mt-2 text-xs leading-6 text-[#929991]">
              An AI-powered digital representation of your professional
              profile. Recruiters can explore your qualifications through
              natural conversations.
            </p>

            <div className="mt-5 flex items-center gap-2 rounded-xl border border-[#a3e635]/20 bg-[#a3e635]/[0.06] px-3 py-2">
              <span className="h-2 w-2 animate-pulse rounded-full bg-[#a3e635]" />
              <span className="text-[10px] text-[#c8f89b]">
                AI connection enabled
              </span>
            </div>
          </div>

          <div className="mt-8">
            <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.18em] text-[#697168]">
              Explore profile topics
            </p>

            <div className="space-y-2">
              {[
                {
                  icon: GraduationCap,
                  title: "Education",
                  desc: "Academic qualifications",
                },
                {
                  icon: Code2,
                  title: "Skills",
                  desc: "Technical expertise",
                },
                {
                  icon: FolderKanban,
                  title: "Projects",
                  desc: "Work and achievements",
                },
                {
                  icon: BriefcaseBusiness,
                  title: "Experience",
                  desc: "Professional journey",
                },
              ].map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.title}
                    className="flex items-center gap-3 rounded-xl p-3 transition hover:bg-white/[0.04]"
                  >
                    <div className="rounded-lg bg-white/[0.05] p-2 text-[#b5ff65]">
                      <Icon size={17} />
                    </div>

                    <div>
                      <p className="text-xs font-medium text-white">
                        {item.title}
                      </p>
                      <p className="mt-1 text-[10px] text-[#737b72]">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-8 rounded-2xl border border-white/[0.07] bg-[#111512] p-4">
            <div className="flex items-center gap-2 text-[#b5ff65]">
              <ShieldCheck size={17} />
              <span className="text-xs font-semibold">
                Evidence-first AI
              </span>
            </div>

            <p className="mt-2 text-[11px] leading-5 text-[#858d83]">
              Answers are generated using resume information. Supporting
              evidence is displayed so recruiters can see where the
              information came from.
            </p>
          </div>
        </aside>

        {/* Chat area */}
        <main className="flex min-h-[calc(100vh-72px)] min-w-0 flex-1 flex-col">

          {/* Chat heading */}
          <div className="border-b border-white/[0.07] px-5 py-5 md:px-8">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#a3e635]/10 text-[#b5ff65]">
                <MessageCircle size={22} />
              </div>

              <div>
                <h1 className="font-semibold text-white">
                  AI Career Twin Chat
                </h1>

                <p className="mt-1 text-xs text-[#858d83]">
                  Ask questions about the candidate's uploaded resume
                </p>
              </div>
            </div>
          </div>

          {/* Resume connection warning */}
          {!resumeId && (
            <div className="mx-5 mt-5 flex items-start gap-3 rounded-xl border border-orange-400/20 bg-orange-400/[0.06] p-4 md:mx-8">
              <AlertCircle
                size={18}
                className="mt-0.5 shrink-0 text-orange-300"
              />
              <div>
                <p className="text-xs font-semibold text-orange-200">
                  Resume not connected
                </p>
                <p className="mt-1 text-xs leading-5 text-[#b6a18a]">
                  Return to your dashboard and upload your resume before
                  starting a conversation.
                </p>
              </div>
            </div>
          )}

          {/* Messages */}
          <div className="flex-1 space-y-6 overflow-y-auto px-5 py-7 md:px-8">
            <div className="mx-auto max-w-3xl">

              <div className="mb-7 text-center">
                <span className="rounded-full border border-white/[0.08] bg-white/[0.03] px-4 py-2 text-[10px] text-[#858d83]">
                  Resume-grounded conversation
                </span>
              </div>

              {messages.map((message) => {
                const isAssistant = message.role === "assistant";

                return (
                  <motion.div
                    key={message.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`mb-6 flex gap-3 ${
                      isAssistant ? "justify-start" : "justify-end"
                    }`}
                  >
                    {isAssistant && (
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#a3e635]/10 text-[#b5ff65]">
                        <Bot size={19} />
                      </div>
                    )}

                    <div
                      className={`max-w-[90%] rounded-2xl p-4 md:max-w-[78%] ${
                        isAssistant
                          ? "rounded-tl-sm border border-white/[0.07] bg-[#141915]"
                          : "rounded-tr-sm bg-[#a3e635] text-[#11150d]"
                      }`}
                    >
                      <p
                        className={`mb-2 text-[10px] font-semibold ${
                          isAssistant
                            ? "text-[#b5ff65]"
                            : "text-[#34431c]"
                        }`}
                      >
                        {isAssistant ? "RECA_AI CAREER TWIN" : "YOU"}
                      </p>

                      <p className="whitespace-pre-wrap text-sm leading-7">
                        {message.text}
                      </p>

                      {/* Insufficient information warning */}
                      {isAssistant && message.insufficient_information && (
                        <div className="mt-4 flex items-start gap-2 rounded-xl border border-orange-400/20 bg-orange-400/[0.06] p-3">
                          <AlertCircle
                            size={15}
                            className="mt-0.5 shrink-0 text-orange-300"
                          />
                          <p className="text-[11px] leading-5 text-orange-200">
                            The uploaded resume does not contain enough
                            information to fully answer this question.
                          </p>
                        </div>
                      )}

                      {/* Evidence */}
                      {isAssistant &&
                        Array.isArray(message.evidence) &&
                        message.evidence.length > 0 && (
                          <div className="mt-4 border-t border-white/[0.08] pt-4">
                            <div className="mb-3 flex items-center gap-2">
                              <FileText
                                size={14}
                                className="text-[#b5ff65]"
                              />
                              <span className="text-[10px] font-bold uppercase tracking-wider text-[#b5ff65]">
                                Resume evidence
                              </span>
                            </div>

                            <div className="space-y-3">
                              {message.evidence.map((item, index) => (
                                <div
                                  key={`${item.section}-${index}`}
                                  className="rounded-xl border border-white/[0.07] bg-black/20 p-3"
                                >
                                  <div className="mb-2 flex items-center gap-2">
                                    <CheckCircle2
                                      size={13}
                                      className="shrink-0 text-[#a3e635]"
                                    />
                                    <span className="text-[10px] font-semibold text-[#d2e9bb]">
                                      {item.section || "Resume section"}
                                    </span>
                                  </div>

                                  <p className="text-xs leading-6 text-[#aeb7aa]">
                                    "{item.quote}"
                                  </p>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                      {/* Message status */}
                      {isAssistant && !message.isWelcome && (
                        <p className="mt-3 text-[9px] text-[#737b72]">
                          {message.error
                            ? "Connection or generation issue"
                            : "AI-generated response · Resume-grounded"}
                        </p>
                      )}
                    </div>

                    {!isAssistant && (
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-violet-400/10 text-violet-300">
                        <UserRound size={19} />
                      </div>
                    )}
                  </motion.div>
                );
              })}

              {/* Typing indicator */}
              {isTyping && (
                <div className="mb-6 flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#a3e635]/10 text-[#b5ff65]">
                    <Bot size={19} />
                  </div>

                  <div className="flex items-center gap-2 rounded-xl bg-[#141915] px-5 py-4">
                    <LoaderCircle
                      size={15}
                      className="animate-spin text-[#a3e635]"
                    />
                    <span className="text-xs text-[#aab3a6]">
                      Career Twin is thinking...
                    </span>
                  </div>
                </div>
              )}

              <div ref={bottomRef} />
            </div>
          </div>

          {/* Suggested questions */}
          <div className="border-t border-white/[0.07] px-5 pt-5 md:px-8">
            <div className="mx-auto max-w-3xl">
              <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.15em] text-[#737b72]">
                Suggested questions
              </p>

              <div className="flex gap-2 overflow-x-auto pb-3">
                {suggestions.map((suggestion) => (
                  <button
                    key={suggestion}
                    disabled={isTyping || !resumeId}
                    onClick={() => sendMessage(suggestion)}
                    className="shrink-0 rounded-xl border border-white/[0.08] bg-[#111512] px-4 py-3 text-left text-[11px] text-[#b7beb4] transition hover:border-[#a3e635]/30 hover:text-[#b5ff65] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Message input */}
          <div className="px-5 pb-6 pt-2 md:px-8">
            <div className="mx-auto max-w-3xl">
              <div className="flex items-end gap-3 rounded-2xl border border-white/[0.1] bg-[#111512] p-3 transition focus-within:border-[#a3e635]/40">
                <textarea
                  value={input}
                  onChange={(event) => setInput(event.target.value)}
                  onKeyDown={handleKeyDown}
                  rows={1}
                  maxLength={1000}
                  placeholder="Ask something about the candidate..."
                  disabled={isTyping || !resumeId}
                  className="max-h-32 min-h-10 flex-1 resize-y bg-transparent px-2 py-2 text-sm text-white outline-none placeholder:text-[#60685f] disabled:opacity-40"
                />

                <button
                  onClick={() => sendMessage()}
                  disabled={!input.trim() || isTyping || !resumeId}
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#a3e635] text-[#11150d] transition hover:bg-[#b5ff65] disabled:cursor-not-allowed disabled:opacity-30"
                  aria-label="Send message"
                >
                  <Send size={18} />
                </button>
              </div>

              <div className="mt-3 flex items-center justify-between gap-3">
                <p className="flex items-center gap-1.5 text-[10px] text-[#737b72]">
                  <Info size={12} />
                  Answers use the uploaded resume as their source.
                </p>

                <span className="text-[10px] text-[#626a61]">
                  Enter to send
                </span>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

export default CareerTwin;
