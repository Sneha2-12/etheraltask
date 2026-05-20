import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import { Plus, LogOut, Menu, X, CheckCircle, Clock, AlertCircle, BarChart3 } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { projectAPI, dashboardAPI } from "../services/api";

export default function Dashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [projects, setProjects] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      // Fetch projects
      const projectsRes = await projectAPI.getAll();
      setProjects(projectsRes.data);

      // Fetch dashboard stats
      const dashboardRes = await dashboardAPI.getStats();
      setStats(dashboardRes.data.stats);
      setTasks(dashboardRes.data.my_tasks);
    } catch (error) {
      toast.error("Failed to fetch data");
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    toast.success("Logged out successfully");
    navigate("/login");
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
          className="w-12 h-12 border-4 border-purple-500 border-t-blue-500 rounded-full"
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
      {/* Animated background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-20 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-5"></div>
        <div className="absolute bottom-20 left-20 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-5"></div>
      </div>

      <div className="relative z-10 flex h-screen">
        {/* Sidebar */}
        <motion.aside
          animate={{ width: sidebarOpen ? 280 : 80 }}
          className="bg-black/40 border-r border-white/10 p-6 flex flex-col overflow-hidden"
        >
          <div className="flex items-center justify-between mb-8">
            {sidebarOpen && <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">EtheralTask</h1>}
            <button onClick={() => setSidebarOpen(!sidebarOpen)} className="p-2 hover:bg-white/10 rounded-lg transition">
              {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>

          <nav className="flex-1 space-y-4">
            <div className="p-4 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-lg border border-white/10">
              {sidebarOpen && <p className="text-sm font-semibold">Welcome, {user?.name}!</p>}
            </div>
          </nav>

          <button onClick={handleLogout} className="w-full flex items-center gap-3 p-3 hover:bg-white/10 rounded-lg transition">
            <LogOut size={20} />
            {sidebarOpen && <span>Logout</span>}
          </button>
        </motion.aside>

        {/* Main Content */}
        <div className="flex-1 overflow-auto">
          {/* Header */}
          <div className="bg-black/20 border-b border-white/10 p-8 flex justify-between items-center sticky top-0 z-20 backdrop-blur">
            <h2 className="text-3xl font-bold">Dashboard</h2>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg font-semibold hover:shadow-lg hover:shadow-purple-500/50 transition"
            >
              <Plus size={20} /> New Project
            </motion.button>
          </div>

          {/* Content */}
          <div className="p-8">
            {/* Stats Grid */}
            {stats && (
              <div className="grid grid-cols-4 gap-6 mb-8">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-white/5 border border-white/10 rounded-xl p-6 hover:bg-white/10 transition"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-gray-400 text-sm">Total Projects</p>
                      <p className="text-3xl font-bold mt-2">{stats.total_projects}</p>
                    </div>
                    <BarChart3 size={32} className="text-blue-400 opacity-50" />
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="bg-white/5 border border-white/10 rounded-xl p-6 hover:bg-white/10 transition"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-gray-400 text-sm">Total Tasks</p>
                      <p className="text-3xl font-bold mt-2">{stats.total_tasks}</p>
                    </div>
                    <Clock size={32} className="text-purple-400 opacity-50" />
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="bg-white/5 border border-white/10 rounded-xl p-6 hover:bg-white/10 transition"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-gray-400 text-sm">Completed</p>
                      <p className="text-3xl font-bold mt-2 text-green-400">{stats.completed_tasks}</p>
                    </div>
                    <CheckCircle size={32} className="text-green-400 opacity-50" />
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="bg-white/5 border border-white/10 rounded-xl p-6 hover:bg-white/10 transition"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-gray-400 text-sm">Overdue</p>
                      <p className="text-3xl font-bold mt-2 text-red-400">{stats.overdue_tasks}</p>
                    </div>
                    <AlertCircle size={32} className="text-red-400 opacity-50" />
                  </div>
                </motion.div>
              </div>
            )}

            {/* Projects & Tasks */}
            <div className="grid grid-cols-2 gap-8">
              {/* Projects */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-white/5 border border-white/10 rounded-xl p-6"
              >
                <h3 className="text-xl font-bold mb-4">Your Projects</h3>
                <div className="space-y-3 max-h-96 overflow-auto">
                  {projects.length > 0 ? (
                    projects.map((project) => (
                      <div
                        key={project._id}
                        className="p-4 bg-white/5 border border-white/10 rounded-lg hover:bg-white/10 transition cursor-pointer group"
                      >
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-semibold group-hover:text-blue-400 transition">{project.title}</p>
                            <p className="text-sm text-gray-400">{project.description}</p>
                          </div>
                          <div
                            className="w-3 h-3 rounded-full"
                            style={{ backgroundColor: project.color || "#3b82f6" }}
                          ></div>
                        </div>
                      </div>
                    ))
                  ) : (
                    <p className="text-gray-400 text-center py-8">No projects yet</p>
                  )}
                </div>
              </motion.div>

              {/* My Tasks */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-white/5 border border-white/10 rounded-xl p-6"
              >
                <h3 className="text-xl font-bold mb-4">My Tasks</h3>
                <div className="space-y-3 max-h-96 overflow-auto">
                  {tasks.length > 0 ? (
                    tasks.map((task) => (
                      <div
                        key={task._id}
                        className="p-4 bg-white/5 border border-white/10 rounded-lg hover:bg-white/10 transition cursor-pointer"
                      >
                        <p className="font-semibold">{task.title}</p>
                        <div className="flex items-center justify-between mt-2">
                          <span className="text-xs bg-blue-500/20 text-blue-300 px-2 py-1 rounded">
                            {task.status || "todo"}
                          </span>
                          <span className="text-xs text-gray-400">
                            {task.due_date ? new Date(task.due_date).toLocaleDateString() : "No date"}
                          </span>
                        </div>
                      </div>
                    ))
                  ) : (
                    <p className="text-gray-400 text-center py-8">No tasks yet</p>
                  )}
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
