import { Eye, EyeOff, Lock, Mail, User } from "lucide-react";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import PageShell from "../components/PageShell";

const RegisterPage = () => {
  const navigate = useNavigate();
  const { register } = useAuth();
  const { showToast } = useToast();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: ""
  });

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!form.name || !form.email || !form.password) {
      showToast("All fields are required.", "error");
      return;
    }
    if (form.password.length < 6) {
      showToast("Password must be at least 6 characters.", "error");
      return;
    }

    setLoading(true);
    try {
      await register(form);
      showToast("Account created successfully.", "success");
      navigate("/profile");
    } catch (error) {
      showToast(error.response?.data?.message || "Registration failed.", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <PageShell>
      <section className="section-shell py-10">
        <div className="grid overflow-hidden rounded-3xl border border-white/10 bg-white/[0.02] md:grid-cols-2">
          <div className="bg-gradient-to-br from-gold/20 via-black to-base p-8 md:p-12">
            <motion.h1
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="font-title text-4xl text-white"
            >
              Join Mehta&apos;s Book Store
            </motion.h1>
            <p className="mt-4 max-w-md text-white/70">
              Register to save your cart, place orders, and unlock a better reading journey.
            </p>
            <img
              src="https://images.unsplash.com/photo-1519682577862-22b62b24e493?auto=format&fit=crop&w=900&q=80"
              alt="Premium books"
              className="mt-8 h-64 w-full rounded-2xl object-cover"
            />
          </div>

          <div className="p-8 md:p-12">
            <h2 className="font-title text-3xl text-white">Create Account</h2>
            <form onSubmit={handleSubmit} className="mt-8 space-y-4">
              <label className="block">
                <span className="mb-2 block text-sm text-white/70">Name</span>
                <div className="flex items-center rounded-xl border border-white/15 bg-black/25 px-3">
                  <User size={17} className="text-white/45" />
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
                    className="w-full bg-transparent px-3 py-3 text-white outline-none"
                    placeholder="Your full name"
                  />
                </div>
              </label>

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
                    placeholder="At least 6 characters"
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
                {loading ? "Creating..." : "Register"}
              </button>
            </form>
            <p className="mt-5 text-sm text-white/60">
              Already have an account?{" "}
              <Link to="/login" className="text-gold">
                Login
              </Link>
            </p>
          </div>
        </div>
      </section>
    </PageShell>
  );
};

export default RegisterPage;

