import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { startLogin } from "@/const";
import { Zap, CheckCircle2, Target, Brain } from "lucide-react";

export default function Home() {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-white text-lg">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navigation */}
      <nav className="border-b border-slate-800 bg-slate-900/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-600 to-teal-500 flex items-center justify-center">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-white">NEXORA</span>
          </div>
          {!isAuthenticated && (
            <Button
              onClick={() => startLogin()}
              className="bg-gradient-to-r from-violet-600 to-teal-500 hover:from-violet-700 hover:to-teal-600 text-white"
            >
              Sign In
            </Button>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="flex-1 flex items-center justify-center px-4 py-20">
        <div className="max-w-4xl w-full space-y-12">
          <div className="space-y-6 text-center">
            <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight">
              Master Your Growth
              <br />
              <span className="bg-gradient-to-r from-violet-400 via-teal-400 to-violet-400 bg-clip-text text-transparent">
                with NEXORA
              </span>
            </h1>
            <p className="text-xl text-slate-300 max-w-2xl mx-auto">
              Manage tasks, track goals, and get personalized guidance from your AI Mentor. All in one beautiful, intuitive platform.
            </p>
            {!isAuthenticated && (
              <Button
                onClick={() => startLogin()}
                size="lg"
                className="bg-gradient-to-r from-violet-600 to-teal-500 hover:from-violet-700 hover:to-teal-600 text-white text-lg px-8 py-6 h-auto"
              >
                Get Started Free
              </Button>
            )}
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
            <Card className="bg-slate-800/50 border-slate-700 hover:border-violet-500/50 transition">
              <CardContent className="pt-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-violet-600 to-violet-400 flex items-center justify-center flex-shrink-0">
                    <CheckCircle2 className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-white mb-2">Task Management</h3>
                    <p className="text-sm text-slate-400">
                      Create, organize, and track tasks with due dates. Stay on top of your daily workload.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-slate-800/50 border-slate-700 hover:border-teal-500/50 transition">
              <CardContent className="pt-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-teal-600 to-teal-400 flex items-center justify-center flex-shrink-0">
                    <Target className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-white mb-2">Goal Tracking</h3>
                    <p className="text-sm text-slate-400">
                      Define long-term goals and visualize progress with intuitive sliders and progress bars.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-slate-800/50 border-slate-700 hover:border-violet-500/50 transition">
              <CardContent className="pt-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-violet-600 to-teal-500 flex items-center justify-center flex-shrink-0">
                    <Brain className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-white mb-2">AI Mentor</h3>
                    <p className="text-sm text-slate-400">
                      Get personalized guidance powered by Google Gemini. Ask for study plans and productivity tips.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800 bg-slate-900/50 py-8 px-4">
        <div className="max-w-7xl mx-auto text-center text-slate-400 text-sm">
          <p>NEXORA © 2026 — Built by ZaRion | Your Personal Growth Operating System</p>
        </div>
      </footer>
    </div>
  );
}
