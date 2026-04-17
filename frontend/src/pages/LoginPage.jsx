import { Eye, EyeOff, Lock, Mail } from "lucide-react";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import PageShell from "../components/PageShell";

const LoginPage = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const { showToast } = useToast();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ email: "", password: "" });

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!form.email || !form.password) {
      showToast("Email and password are required.", "error");
      return;
    }

    setLoading(true);
    try {
      await login(form);
      showToast("Welcome back!", "success");
      navigate("/profile");
    } catch (error) {
      showToast(error.response?.data?.message || "Login failed.", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <PageShell>
      <section className="section-shell py-10">
        <div className="grid overflow-hidden rounded-3xl border border-white/10 bg-white/[0.02] md:grid-cols-2">
          <div className="bg-hero p-8 md:p-12">
            <motion.h1
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="font-title text-4xl text-white"
            >
              Welcome Back
            </motion.h1>
            <p className="mt-4 max-w-md text-white/70">
              Log in to continue your premium bookstore experience with saved cart and orders.
            </p>
            <img
              src="https://images.unsplash.com/photo-1481627834876-b7833e8f5570?auto=format&fit=crop&w=900&q=80"
              alt="Library aesthetic"
              className="mt-8 h-64 w-full rounded-2xl object-cover"
            />
          </div>

          <div className="p-8 md:p-12">
            <h2 className="font-title text-3xl text-white">Sign In</h2>
            <form onSubmit={handleSubmit} className="mt-8 space-y-4">
              <label className="block">
                <span className="mb-2 block text-sm text-white/70">Email</span>
                <div className="flex items-center rounded-xl border border-white/15 bg-black/25 px-3">
                  <Mail size={17} className="text-white/45" />
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
                    className="w-full bg-transparent px-3 py-3 text-white outline-none"
                    placeholder="you@example.com"
                  />
                </div>
              </label>

              <label className="block">
                <span className="mb-2 block text-sm text-white/70">Password</span>
                <div className="flex items-center rounded-xl border border-white/15 bg-black/25 px-3">
                  <Lock size={17} className="text-white/45" />
                  <input
                    type={showPassword ? "text" : "password"}
                    value={form.password}
                    onChange={(e) => setForm((prev) => ({ ...prev, password: e.target.value }))}
                    className="w-full bg-transparent px-3 py-3 text-white outline-none"
                    placeholder="••••••••"
                  />
                  <button type="button" onClick={() => setShowPassword((prev) => !prev)}>
                    {showPassword ? <EyeOff size={18} className="text-white/60" /> : <Eye size={18} className="text-white/60" />}
                  </button>
                </div>
              </label>

              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-xl bg-gold px-4 py-3 text-sm font-bold uppercase tracking-wide text-black transition hover:brightness-110 disabled:opacity-70"
              >
                {loading ? "Signing In..." : "Login"}
              </button>
            </form>
            <p className="mt-5 text-sm text-white/60">
              New here?{" "}
              <Link to="/register" className="text-gold">
                Create account
              </Link>
            </p>
          </div>
        </div>
      </section>
    </PageShell>
  );
};

export default LoginPage;

