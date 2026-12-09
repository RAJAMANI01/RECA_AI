
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Eye,
  EyeOff,
  ArrowRight,
  Sparkles,
  Fingerprint,
  ShieldCheck,
} from "lucide-react";
import API from "../api";

function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [remember, setRemember] = useState(true);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  async function handleLogin(e) {
    e.preventDefault();
    setError("");

    if (!email.trim() || !password) {
      setError("Please enter your email and password.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }

    try {
      setLoading(true);

      const response = await API.post("/auth/login", {
        email: email.trim(),
        password,
      });

      if (response.data.user) {
        const userData = {
          ...response.data.user,
          remember,
        };

        localStorage.setItem(
          "recai_demo_user",
          JSON.stringify(userData)
        );
      }

      navigate("/dashboard");
    } catch (err) {
      const detail = err.response?.data?.detail;

      if (typeof detail === "string") {
        setError(detail);
      } else if (Array.isArray(detail)) {
        setError(detail.map((item) => item.msg).join(", "));
      } else if (err.response?.status === 401) {
        setError("Incorrect email or password. Please try again.");
      } else {
        setError(
          "Unable to sign in. Please check your backend connection and try again."
        );
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#090b0a] text-white">
      <div className="grid min-h-screen lg:grid-cols-2">

        {/* LEFT BRANDING PANEL */}
        <section className="relative hidden flex-col justify-between overflow-hidden border-r border-white/10 bg-[#101710] p-12 lg:flex">
          <div className="absolute -left-32 top-40 h-96 w-96 rounded-full bg-lime-400/10 blur-[120px]" />

          <Link to="/" className="relative z-10 text-3xl font-black">
            RECA<span className="text-lime-400">_AI</span>
          </Link>

          <div className="relative z-10 max-w-lg">
            <div className="mb-8 flex h-16 w-16 items-center justify-center rounded-2xl border border-lime-400/20 bg-lime-400/10 text-lime-400">
              <Fingerprint size={34} />
            </div>

            <p className="mb-5 text-sm font-semibold tracking-[0.25em] text-lime-400">
              YOUR PROFESSIONAL IDENTITY
            </p>

            <h1 className="text-5xl font-bold leading-tight">
              Your story deserves
              <span className="text-lime-400"> to be seen.</span>
            </h1>

            <p className="mt-7 max-w-md leading-8 text-gray-400">
              Enter a new way of presenting your professional journey.
              Your skills, achievements and ambitions, brought together
              through AI.
            </p>

            <div className="mt-12 space-y-5">
              <div className="flex items-center gap-4">
                <ShieldCheck className="text-lime-400" />
                <span className="text-sm text-gray-300">
                  Your professional identity, protected
                </span>
              </div>

              <div className="flex items-center gap-4">
                <Sparkles className="text-lime-400" />
                <span className="text-sm text-gray-300">
                  Intelligent career experiences
                </span>
              </div>
            </div>
          </div>

          <p className="relative z-10 text-xs tracking-widest text-gray-600">
            THE FUTURE OF PROFESSIONAL IDENTITY
          </p>
        </section>

        {/* LOGIN FORM */}
        <section className="flex items-center justify-center px-6 py-12">
          <div className="w-full max-w-md">

            <Link to="/" className="mb-12 inline-block text-2xl font-black lg:hidden">
              RECA<span className="text-lime-400">_AI</span>
            </Link>

            <div className="mb-10">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-lime-400/20 bg-lime-400/10 px-4 py-2 text-xs text-lime-300">
                <Sparkles size={14} />
                Welcome back
              </div>

              <h2 className="text-4xl font-bold">
                Sign in to RECA_AI
              </h2>

              <p className="mt-4 text-sm leading-7 text-gray-400">
                Continue building your digital professional identity.
              </p>
            </div>

            <form onSubmit={handleLogin} className="space-y-6">
              <div>
                <label className="mb-2 block text-sm text-gray-300">
                  Email address
                </label>

                <input
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-xl border border-white/10 bg-[#111512] px-4 py-4 text-white outline-none transition placeholder:text-gray-600 focus:border-lime-400"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm text-gray-300">
                  Password
                </label>

                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full rounded-xl border border-white/10 bg-[#111512] px-4 py-4 pr-12 text-white outline-none transition placeholder:text-gray-600 focus:border-lime-400"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-lime-400"
                    aria-label="Toggle password visibility"
                  >
                    {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between text-sm">
                <label className="flex cursor-pointer items-center gap-2 text-gray-400">
                  <input
                    type="checkbox"
                    checked={remember}
                    onChange={(e) => setRemember(e.target.checked)}
                    className="accent-lime-400"
                  />
                  Remember me
                </label>

                <button
                  type="button"
                  className="text-lime-400 hover:text-lime-300"
                  onClick={() =>
                    setError("Password recovery is not yet implemented.")
                  }
                >
                  Forgot password?
                </button>
              </div>

              {error && (
                <p
                  role="alert"
                  className="rounded-lg border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-400"
                >
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="flex w-full items-center justify-center gap-3 rounded-xl bg-lime-400 py-4 font-bold text-black transition hover:bg-lime-300 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? "Signing in..." : "Sign In"}
                {!loading && <ArrowRight size={18} />}
              </button>
            </form>

            <div className="my-8 flex items-center gap-4">
              <div className="h-px flex-1 bg-white/10" />
              <span className="text-xs text-gray-600">NEW TO RECA_AI?</span>
              <div className="h-px flex-1 bg-white/10" />
            </div>

            <p className="text-center text-sm text-gray-400">
              Don't have an account?{" "}
              <Link
                to="/register"
                className="font-semibold text-lime-400 hover:text-lime-300"
              >
                Create account
              </Link>
            </p>

            <Link
              to="/"
              className="mt-10 block text-center text-xs text-gray-600 hover:text-lime-400"
            >
              ← Back to homepage
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}

export default Login;
