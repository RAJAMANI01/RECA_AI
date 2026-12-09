
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Eye,
  EyeOff,
  ArrowRight,
  Sparkles,
  UserRound,
  Mail,
  LockKeyhole,
} from "lucide-react";
import API from "../api";

function Register() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [error, setError] = useState("");
  const navigate = useNavigate();

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  }

  async function handleRegister(e) {
    e.preventDefault();
    setError("");

    if (
      !form.name.trim() ||
      !form.email.trim() ||
      !form.password ||
      !form.confirmPassword
    ) {
      setError("Please complete all the fields.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setError("Please enter a valid email address.");
      return;
    }

    if (form.password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    if (form.password.length > 128) {
      setError("Password must not exceed 128 characters.");
      return;
    }

    if (form.name.trim().length > 120) {
      setError("Name must not exceed 120 characters.");
      return;
    }

    if (form.email.trim().length > 255) {
      setError("Email must not exceed 255 characters.");
      return;
    }

    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    try {
      setLoading(true);

      const response = await API.post("/auth/register", {
        name: form.name.trim(),
        email: form.email.trim(),
        password: form.password,
      });

      // Keep the returned user details for existing frontend pages.
      if (response.data.user) {
        localStorage.setItem(
          "recai_demo_user",
          JSON.stringify(response.data.user)
        );
      }

      navigate("/dashboard");
    } catch (err) {
      const detail = err.response?.data?.detail;

      if (typeof detail === "string") {
        setError(detail);
      } else if (Array.isArray(detail)) {
        setError(detail.map((item) => item.msg).join(", "));
      } else {
        setError(
          "Unable to create your account. Please check your backend connection and try again."
        );
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#090b0a] text-white">
      <div className="grid min-h-screen lg:grid-cols-2">

        {/* LEFT BRANDING */}
        <section className="relative hidden flex-col justify-between overflow-hidden border-r border-white/10 bg-[#101710] p-12 lg:flex">
          <div className="absolute -left-32 top-40 h-96 w-96 rounded-full bg-lime-400/10 blur-[120px]" />

          <Link to="/" className="relative z-10 text-3xl font-black">
            RECA<span className="text-lime-400">_AI</span>
          </Link>

          <div className="relative z-10 max-w-lg">
            <div className="mb-8 flex h-16 w-16 items-center justify-center rounded-2xl border border-lime-400/20 bg-lime-400/10 text-lime-400">
              <Sparkles size={34} />
            </div>

            <p className="mb-5 text-sm font-semibold tracking-[0.25em] text-lime-400">
              CREATE YOUR IDENTITY
            </p>

            <h1 className="text-5xl font-bold leading-tight">
              Don't just show
              <span className="text-lime-400"> your resume.</span>
              <br />
              Tell your story.
            </h1>

            <p className="mt-7 leading-8 text-gray-400">
              Create your account and transform your professional
              journey into an interactive digital experience.
            </p>

            <div className="mt-12 rounded-2xl border border-white/10 bg-white/[0.03] p-6">
              <p className="text-sm text-gray-400">
                YOUR NEXT CHAPTER STARTS HERE
              </p>
              <p className="mt-3 text-2xl font-bold">
                Build. Present. Connect.
              </p>
            </div>
          </div>

          <p className="relative z-10 text-xs tracking-widest text-gray-600">
            THE FUTURE OF PROFESSIONAL IDENTITY
          </p>
        </section>

        {/* REGISTRATION FORM */}
        <section className="flex items-center justify-center px-6 py-12">
          <div className="w-full max-w-md">

            <Link to="/" className="mb-10 inline-block text-2xl font-black lg:hidden">
              RECA<span className="text-lime-400">_AI</span>
            </Link>

            <div className="mb-8">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-lime-400/20 bg-lime-400/10 px-4 py-2 text-xs text-lime-300">
                <Sparkles size={14} />
                Start your journey
              </div>

              <h2 className="text-4xl font-bold">
                Create account
              </h2>

              <p className="mt-4 text-sm leading-7 text-gray-400">
                Join RECA_AI and give your career a new identity.
              </p>
            </div>

            <form onSubmit={handleRegister} className="space-y-5">
              <div>
                <label className="mb-2 block text-sm text-gray-300">
                  Full name
                </label>

                <div className="relative">
                  <UserRound
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
                    size={18}
                  />

                  <input
                    type="text"
                    name="name"
                    placeholder="Enter your full name"
                    value={form.name}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-white/10 bg-[#111512] py-4 pl-12 pr-4 outline-none placeholder:text-gray-600 focus:border-lime-400"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm text-gray-300">
                  Email address
                </label>

                <div className="relative">
                  <Mail
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
                    size={18}
                  />

                  <input
                    type="email"
                    name="email"
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-white/10 bg-[#111512] py-4 pl-12 pr-4 outline-none placeholder:text-gray-600 focus:border-lime-400"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm text-gray-300">
                  Password
                </label>

                <div className="relative">
                  <LockKeyhole
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
                    size={18}
                  />

                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    placeholder="Minimum 8 characters"
                    value={form.password}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-white/10 bg-[#111512] py-4 pl-12 pr-12 outline-none placeholder:text-gray-600 focus:border-lime-400"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500"
                    aria-label="Toggle password visibility"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm text-gray-300">
                  Confirm password
                </label>

                <div className="relative">
                  <LockKeyhole
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
                    size={18}
                  />

                  <input
                    type={showConfirm ? "text" : "password"}
                    name="confirmPassword"
                    placeholder="Re-enter your password"
                    value={form.confirmPassword}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-white/10 bg-[#111512] py-4 pl-12 pr-12 outline-none placeholder:text-gray-600 focus:border-lime-400"
                  />

                  <button
                    type="button"
                    onClick={() => setShowConfirm(!showConfirm)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500"
                    aria-label="Toggle confirm password visibility"
                  >
                    {showConfirm ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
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
                {loading ? "Creating account..." : "Create My Account"}
                {!loading && <ArrowRight size={18} />}
              </button>
            </form>

            <p className="mt-8 text-center text-sm text-gray-400">
              Already have an account?{" "}
              <Link
                to="/login"
                className="font-semibold text-lime-400 hover:text-lime-300"
              >
                Sign in
              </Link>
            </p>

            <Link
              to="/"
              className="mt-8 block text-center text-xs text-gray-600 hover:text-lime-400"
            >
              ← Back to homepage
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}

export default Register;
