import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { CheckCircle, Zap, BarChart3, Users, ArrowRight } from "lucide-react";

export default function Home() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  if (token) {
    navigate("/dashboard");
    return null;
  }

  const features = [
    { icon: CheckCircle, title: "Task Management", desc: "Organize & track your tasks with ease" },
    { icon: Zap, title: "Real-time Updates", desc: "Stay synchronized across all devices" },
    { icon: BarChart3, title: "Analytics", desc: "Track progress with detailed insights" },
    { icon: Users, title: "Team Collaboration", desc: "Work together seamlessly" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white overflow-hidden">
      {/* Animated background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse" style={{ animationDelay: "2s" }}></div>
      </div>

      <div className="relative z-10">
        {/* Navbar */}
        <nav className="flex justify-between items-center px-8 py-6 backdrop-blur-md bg-black/20 border-b border-white/10">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            ✨ EtheralTask
          </motion.div>
          <div className="flex gap-4">
            <button onClick={() => navigate("/login")} className="px-6 py-2 text-white hover:bg-white/10 rounded-lg transition">
              Login
            </button>
            <button onClick={() => navigate("/signup")} className="px-6 py-2 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg hover:shadow-lg hover:shadow-purple-500/50 transition">
              Get Started
            </button>
          </div>
        </nav>

        {/* Hero Section */}
        <div className="grid grid-cols-2 gap-12 px-8 py-20 max-w-7xl mx-auto items-center">
          <motion.div initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
            <h1 className="text-6xl font-bold leading-tight mb-6">
              Master Your <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">Productivity</span>
            </h1>
            <p className="text-xl text-gray-300 mb-8">
              EtheralTask helps teams organize, track, and complete projects efficiently with beautiful UI and powerful features.
            </p>
            <div className="flex gap-4">
              <button onClick={() => navigate("/signup")} className="px-8 py-3 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg font-semibold hover:shadow-lg hover:shadow-purple-500/50 transition flex items-center gap-2">
                Start Free <ArrowRight size={20} />
              </button>
              <button className="px-8 py-3 border border-white/30 rounded-lg font-semibold hover:bg-white/5 transition">
                Watch Demo
              </button>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6 }} className="relative">
            <div className="bg-gradient-to-br from-blue-500/20 to-purple-500/20 p-8 rounded-2xl border border-white/10 backdrop-blur">
              <div className="bg-black/40 rounded-xl p-6 space-y-4">
                <div className="h-3 w-3/4 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full"></div>
                <div className="h-3 w-1/2 bg-white/20 rounded-full"></div>
                <div className="space-y-2">
                  <div className="h-2 w-full bg-white/10 rounded-full"></div>
                  <div className="h-2 w-full bg-white/10 rounded-full"></div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Features Section */}
        <div className="px-8 py-20 max-w-7xl mx-auto">
          <motion.h2 initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-4xl font-bold text-center mb-12">
            Powerful Features
          </motion.h2>
          <div className="grid grid-cols-4 gap-6">
            {features.map((feature, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="bg-white/5 border border-white/10 rounded-xl p-6 hover:bg-white/10 transition group cursor-pointer">
                <feature.icon className="w-12 h-12 text-blue-400 mb-4 group-hover:text-purple-400 transition" />
                <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                <p className="text-gray-400 text-sm">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="px-8 py-20 max-w-7xl mx-auto text-center">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-gradient-to-r from-blue-500/20 to-purple-500/20 border border-white/10 rounded-2xl p-12">
            <h2 className="text-3xl font-bold mb-4">Ready to transform your workflow?</h2>
            <p className="text-gray-300 mb-8">Join thousands of teams using EtheralTask</p>
            <button onClick={() => navigate("/signup")} className="px-8 py-3 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg font-semibold hover:shadow-lg hover:shadow-purple-500/50 transition">
              Start Now - It's Free
            </button>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
