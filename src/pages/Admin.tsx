import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Helmet } from "react-helmet-async";
import { Lock, LogOut, Save, FileText, Image as ImageIcon, Settings } from "lucide-react";
import { validateToken } from "../services/github";

export default function Admin() {
  const [token, setToken] = useState("");
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const savedToken = sessionStorage.getItem("github_pat");
    if (savedToken) {
      setIsAuthenticated(true);
      setToken(savedToken);
    }
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token) return;

    setIsLoading(true);
    setError("");

    const isValid = await validateToken(token);
    
    if (isValid) {
      sessionStorage.setItem("github_pat", token);
      setIsAuthenticated(true);
    } else {
      setError("Invalid GitHub Personal Access Token.");
    }
    
    setIsLoading(false);
  };

  const handleLogout = () => {
    sessionStorage.removeItem("github_pat");
    setIsAuthenticated(false);
    setToken("");
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-rose-50/30 p-4">
        <Helmet>
          <title>Admin Login | Mahi Treats</title>
        </Helmet>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md bg-white p-8 rounded-3xl shadow-sm border border-rose-100"
        >
          <div className="flex justify-center mb-6">
            <div className="h-16 w-16 bg-primary/10 rounded-full flex items-center justify-center text-primary">
              <Lock className="h-8 w-8" />
            </div>
          </div>
          <h1 className="text-2xl font-bold font-serif text-center text-foreground mb-2">Admin Access</h1>
          <p className="text-center text-muted-foreground mb-8 text-sm">
            Enter your GitHub Personal Access Token to manage the website content.
          </p>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <input
                type="password"
                placeholder="ghp_xxxxxxxxxxxxxxxxxxxx"
                value={token}
                onChange={(e) => setToken(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-rose-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all bg-rose-50/30"
              />
            </div>
            
            {error && <p className="text-sm text-red-500 font-medium">{error}</p>}
            
            <button
              type="submit"
              disabled={isLoading || !token}
              className="w-full py-3 bg-foreground text-white rounded-xl font-medium hover:bg-foreground/90 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? "Verifying..." : "Authenticate"}
            </button>
          </form>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-rose-50/30 flex flex-col md:flex-row">
      <Helmet>
        <title>Dashboard | Mahi Treats Admin</title>
      </Helmet>

      {/* Sidebar */}
      <aside className="w-full md:w-64 bg-white border-r border-rose-100 flex flex-col">
        <div className="p-6 border-b border-rose-100">
          <h2 className="text-xl font-bold font-serif text-foreground">Mahi Treats</h2>
          <span className="text-xs text-muted-foreground uppercase tracking-widest">Admin Panel</span>
        </div>
        
        <nav className="flex-1 p-4 space-y-2">
          <button className="w-full flex items-center gap-3 px-4 py-3 bg-primary/10 text-primary rounded-xl font-medium transition-colors">
            <FileText className="h-5 w-5" />
            Cakes & Content
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-3 text-muted-foreground hover:bg-rose-50 hover:text-foreground rounded-xl font-medium transition-colors">
            <ImageIcon className="h-5 w-5" />
            Media Uploads
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-3 text-muted-foreground hover:bg-rose-50 hover:text-foreground rounded-xl font-medium transition-colors">
            <Settings className="h-5 w-5" />
            Site Settings
          </button>
        </nav>

        <div className="p-4 border-t border-rose-100">
          <button 
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 px-4 py-2 text-red-500 hover:bg-red-50 rounded-lg font-medium transition-colors"
          >
            <LogOut className="h-4 w-4" />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold font-serif text-foreground">Cakes Management</h1>
            <p className="text-muted-foreground">Manage JSON content and directly commit to GitHub.</p>
          </div>
          <button className="flex items-center gap-2 px-6 py-2.5 bg-primary text-white rounded-xl font-medium hover:bg-primary/90 transition-all shadow-sm">
            <Save className="h-4 w-4" />
            Publish Changes
          </button>
        </div>

        <div className="bg-white rounded-3xl p-8 border border-rose-100 shadow-sm">
          <div className="text-center py-20 text-muted-foreground">
            <FileText className="h-12 w-12 mx-auto text-rose-200 mb-4" />
            <h3 className="text-lg font-medium text-foreground mb-1">Content Editor Simulator</h3>
            <p className="max-w-md mx-auto">
              In the full implementation, this area would render a visual form connected to the GitHub API, updating the JSON files in the repository and triggering a Vercel redeployment upon saving.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
