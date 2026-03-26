import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Briefcase, Eye, EyeOff } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";

interface LoginPageProps {
  onLogin: () => void;
}

export default function LoginPage({ onLogin }: LoginPageProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      onLogin();
    }, 800);
  }

  return (
    <div className="min-h-screen bg-[#F3F5F8] flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="w-full max-w-4xl bg-white rounded-2xl shadow-2xl overflow-hidden flex"
        style={{ minHeight: 560 }}
      >
        {/* Left panel */}
        <div
          className="hidden md:flex flex-col justify-between p-10 relative overflow-hidden"
          style={{
            width: "45%",
            background:
              "linear-gradient(160deg, #0B1F3A 0%, #0E2A55 60%, #1a3a7a 100%)",
          }}
        >
          {/* Decorative shapes */}
          <div
            className="absolute top-[-60px] right-[-60px] w-64 h-64 rounded-full opacity-10"
            style={{ background: "#2F80ED" }}
          />
          <div
            className="absolute bottom-[-40px] left-[-40px] w-48 h-48 rounded-full opacity-10"
            style={{ background: "#2F80ED" }}
          />
          <div
            className="absolute bottom-40 right-8 w-24 h-24 rounded-full opacity-[0.07]"
            style={{ background: "#60A5FA" }}
          />
          <div
            className="absolute top-40 left-[-20px] w-32 h-32 rotate-45 opacity-[0.06]"
            style={{ background: "#93C5FD", borderRadius: 8 }}
          />

          {/* Logo */}
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-12">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center"
                style={{ background: "#2F80ED" }}
              >
                <Briefcase className="w-5 h-5 text-white" />
              </div>
              <span className="text-white text-xl font-bold tracking-wide">
                GoCareer
              </span>
            </div>
            <h1 className="text-white text-3xl font-bold leading-snug mb-4">
              Empowering your
              <br />
              hiring journey
            </h1>
            <p
              className="text-blue-200 text-sm leading-relaxed"
              style={{ opacity: 0.8 }}
            >
              Manage recruiters, candidates, and job listings from one powerful
              admin dashboard.
            </p>
          </div>

          {/* Stats */}
          <div className="relative z-10 grid grid-cols-2 gap-4">
            {[
              { label: "Recruiters", value: "247+" },
              { label: "Candidates", value: "1,842+" },
              { label: "Active Jobs", value: "389" },
              { label: "Monthly Revenue", value: "$48K" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl p-3"
                style={{ background: "rgba(255,255,255,0.07)" }}
              >
                <div className="text-white font-bold text-lg">{stat.value}</div>
                <div className="text-blue-300 text-xs" style={{ opacity: 0.8 }}>
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right panel */}
        <div className="flex-1 flex flex-col justify-center px-8 md:px-12 py-10">
          <div className="max-w-sm mx-auto w-full">
            <div className="mb-8">
              <div className="flex items-center gap-2 md:hidden mb-6">
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center"
                  style={{ background: "#0B1F3A" }}
                >
                  <Briefcase className="w-4 h-4 text-white" />
                </div>
                <span
                  className="font-bold text-lg"
                  style={{ color: "#0B1F3A" }}
                >
                  GoCareer
                </span>
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-1">
                Welcome Back!
              </h2>
              <p className="text-gray-500 text-sm">
                Sign in to the admin dashboard
              </p>
            </div>

            <form
              onSubmit={handleSubmit}
              className="space-y-5"
              data-ocid="login.dialog"
            >
              <div className="space-y-1.5">
                <Label
                  htmlFor="email"
                  className="text-sm font-medium text-gray-700"
                >
                  Email Address
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="admin@gocareer.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="h-11 border-gray-200 focus:border-blue-500 focus:ring-blue-500"
                  data-ocid="login.input"
                />
              </div>

              <div className="space-y-1.5">
                <Label
                  htmlFor="password"
                  className="text-sm font-medium text-gray-700"
                >
                  Password
                </Label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="h-11 border-gray-200 focus:border-blue-500 focus:ring-blue-500 pr-10"
                    data-ocid="login.input"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    {showPassword ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              <div className="flex justify-end">
                <button
                  type="button"
                  className="text-sm font-medium"
                  style={{ color: "#2F80ED" }}
                >
                  Forgot Password?
                </button>
              </div>

              <Button
                type="submit"
                className="w-full h-11 text-sm font-semibold text-white"
                style={{ background: "#0B1F3A" }}
                disabled={isLoading}
                data-ocid="login.submit_button"
              >
                {isLoading ? (
                  <span className="flex items-center gap-2">
                    <svg
                      aria-hidden="true"
                      className="animate-spin h-4 w-4"
                      viewBox="0 0 24 24"
                      fill="none"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      />
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                      />
                    </svg>
                    Signing in...
                  </span>
                ) : (
                  "Sign In"
                )}
              </Button>
            </form>

            <p className="mt-8 text-center text-xs text-gray-400">
              © {new Date().getFullYear()} GoCareer Admin Panel. All rights
              reserved.
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
