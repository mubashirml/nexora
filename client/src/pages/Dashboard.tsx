import { trpc } from "@/lib/trpc";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { CheckCircle2, Clock, Target, Zap } from "lucide-react";
import { useLocation } from "wouter";

export default function Dashboard() {
  const [, navigate] = useLocation();
  const { data: tasks = [] } = trpc.tasks.list.useQuery();
  const { data: goals = [] } = trpc.goals.list.useQuery();

  const completedTasks = tasks.filter((t) => t.completed).length;
  const pendingTasks = tasks.filter((t) => !t.completed).length;
  const avgGoalProgress = goals.length > 0 ? Math.round(goals.reduce((sum, g) => sum + g.progress, 0) / goals.length) : 0;

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <h1 className="text-4xl font-bold text-white">Welcome to NEXORA</h1>
        <p className="text-slate-400">Your personal growth operating system — Built by ZaRion</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-slate-800 border-slate-700">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-slate-300 flex items-center gap-2">
              <Clock className="w-4 h-4" />
              Active Tasks
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-white">{pendingTasks}</div>
            <p className="text-xs text-slate-400 mt-1">{completedTasks} completed</p>
          </CardContent>
        </Card>

        <Card className="bg-slate-800 border-slate-700">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-slate-300 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4" />
              Completion Rate
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-white">
              {tasks.length > 0 ? Math.round((completedTasks / tasks.length) * 100) : 0}%
            </div>
            <p className="text-xs text-slate-400 mt-1">of all tasks</p>
          </CardContent>
        </Card>

        <Card className="bg-slate-800 border-slate-700">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-slate-300 flex items-center gap-2">
              <Target className="w-4 h-4" />
              Active Goals
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-white">{goals.length}</div>
            <p className="text-xs text-slate-400 mt-1">avg {avgGoalProgress}% progress</p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-violet-600 to-teal-500 border-0">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-white flex items-center gap-2">
              <Zap className="w-4 h-4" />
              AI Mentor
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-xs text-white/80">Get personalized guidance</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="bg-slate-800 border-slate-700">
          <CardHeader>
            <CardTitle className="text-white">Recent Tasks</CardTitle>
            <CardDescription>Your upcoming deadlines</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {tasks.slice(0, 5).map((task) => (
              <div key={task.id} className="flex items-start gap-3 pb-3 border-b border-slate-700 last:border-0">
                <div className="flex-1">
                  <p className="text-sm font-medium text-white line-clamp-1">{task.title}</p>
                  <p className="text-xs text-slate-400">
                    {task.dueDate ? new Date(task.dueDate).toLocaleDateString() : "No due date"}
                  </p>
                </div>
                <span className={`text-xs px-2 py-1 rounded ${task.completed ? "bg-green-900 text-green-200" : "bg-yellow-900 text-yellow-200"}`}>
                  {task.completed ? "Done" : "Pending"}
                </span>
              </div>
            ))}
            {tasks.length === 0 && <p className="text-sm text-slate-400">No tasks yet. Create one to get started!</p>}
          </CardContent>
        </Card>

        <Card className="bg-slate-800 border-slate-700">
          <CardHeader>
            <CardTitle className="text-white">Goal Progress</CardTitle>
            <CardDescription>Track your long-term objectives</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {goals.slice(0, 5).map((goal) => (
              <div key={goal.id} className="space-y-2">
                <div className="flex justify-between items-center">
                  <p className="text-sm font-medium text-white line-clamp-1">{goal.title}</p>
                  <span className="text-xs text-slate-400">{goal.progress}%</span>
                </div>
                <Progress value={goal.progress} className="h-2" />
              </div>
            ))}
            {goals.length === 0 && <p className="text-sm text-slate-400">No goals yet. Create one to track progress!</p>}
          </CardContent>
        </Card>
      </div>

      <div className="flex gap-3 flex-wrap">
        <Button onClick={() => navigate("/tasks")} className="bg-blue-600 hover:bg-blue-700">
          Manage Tasks
        </Button>
        <Button onClick={() => navigate("/goals")} className="bg-purple-600 hover:bg-purple-700">
          Track Goals
        </Button>
        <Button onClick={() => navigate("/ai-mentor")} className="bg-gradient-to-r from-violet-600 to-teal-500 hover:from-violet-700 hover:to-teal-600">
          Ask AI Mentor
        </Button>
      </div>
    </div>
  );
}
