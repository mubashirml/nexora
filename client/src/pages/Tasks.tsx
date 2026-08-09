import { useState } from "react";
import { trpc } from "@/lib/trpc";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Trash2, Edit2, CheckCircle2, Circle, AlertCircle, Plus } from "lucide-react";
import { toast } from "sonner";

export default function Tasks() {
  const [filter, setFilter] = useState<"all" | "pending" | "completed" | "overdue">("all");
  const [isOpen, setIsOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [formData, setFormData] = useState({ title: "", description: "", dueDate: "" });

  const { data: tasks = [], refetch } = trpc.tasks.list.useQuery();
  const createMutation = trpc.tasks.create.useMutation();
  const updateMutation = trpc.tasks.update.useMutation();
  const deleteMutation = trpc.tasks.delete.useMutation();

  const now = new Date();
  const filteredTasks = tasks.filter((task) => {
    if (filter === "pending") return !task.completed;
    if (filter === "completed") return task.completed;
    if (filter === "overdue") {
      return !task.completed && task.dueDate && new Date(task.dueDate) < now;
    }
    return true;
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title.trim()) {
      toast.error("Task title is required");
      return;
    }

    try {
      if (editingId) {
        await updateMutation.mutateAsync({
          id: editingId,
          title: formData.title,
          description: formData.description || undefined,
          dueDate: formData.dueDate ? new Date(formData.dueDate) : undefined,
        });
        toast.success("Task updated");
      } else {
        await createMutation.mutateAsync({
          title: formData.title,
          description: formData.description || undefined,
          dueDate: formData.dueDate ? new Date(formData.dueDate) : undefined,
        });
        toast.success("Task created");
      }
      setFormData({ title: "", description: "", dueDate: "" });
      setEditingId(null);
      setIsOpen(false);
      refetch();
    } catch (error) {
      toast.error("Failed to save task");
    }
  };

  const handleToggleComplete = async (taskId: number, completed: number) => {
    try {
      await updateMutation.mutateAsync({
        id: taskId,
        completed: completed ? 0 : 1,
      });
      refetch();
    } catch (error) {
      toast.error("Failed to update task");
    }
  };

  const handleDelete = async (taskId: number) => {
    try {
      await deleteMutation.mutateAsync({ id: taskId });
      toast.success("Task deleted");
      refetch();
    } catch (error) {
      toast.error("Failed to delete task");
    }
  };

  const handleEdit = (task: any) => {
    setEditingId(task.id);
    setFormData({
      title: task.title,
      description: task.description || "",
      dueDate: task.dueDate ? new Date(task.dueDate).toISOString().split("T")[0] : "",
    });
    setIsOpen(true);
  };

  const getTaskState = (task: any) => {
    if (task.completed) return "Completed";
    if (task.dueDate && new Date(task.dueDate) < now) return "Overdue";
    return "Pending";
  };

  const getStateColor = (state: string) => {
    switch (state) {
      case "Completed":
        return "bg-green-900 text-green-200";
      case "Overdue":
        return "bg-red-900 text-red-200";
      case "Pending":
        return "bg-yellow-900 text-yellow-200";
      default:
        return "bg-slate-700 text-slate-200";
    }
  };

  const getStateIcon = (state: string) => {
    switch (state) {
      case "Completed":
        return <CheckCircle2 className="w-4 h-4" />;
      case "Overdue":
        return <AlertCircle className="w-4 h-4" />;
      case "Pending":
        return <Circle className="w-4 h-4" />;
      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-white">Tasks</h1>
          <p className="text-slate-400">Manage your daily tasks and deadlines</p>
        </div>
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
          <DialogTrigger asChild>
            <Button
              onClick={() => {
                setEditingId(null);
                setFormData({ title: "", description: "", dueDate: "" });
              }}
              className="bg-blue-600 hover:bg-blue-700"
            >
              <Plus className="w-4 h-4 mr-2" />
              New Task
            </Button>
          </DialogTrigger>
          <DialogContent className="bg-slate-800 border-slate-700">
            <DialogHeader>
              <DialogTitle className="text-white">{editingId ? "Edit Task" : "Create Task"}</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-sm font-medium text-slate-300">Title *</label>
                <Input
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="Task title"
                  className="bg-slate-700 border-slate-600 text-white mt-1"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-slate-300">Description</label>
                <Textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Task description"
                  className="bg-slate-700 border-slate-600 text-white mt-1"
                  rows={3}
                />
              </div>
              <div>
                <label className="text-sm font-medium text-slate-300">Due Date</label>
                <Input
                  type="date"
                  value={formData.dueDate}
                  onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
                  className="bg-slate-700 border-slate-600 text-white mt-1"
                />
              </div>
              <div className="flex gap-2 justify-end">
                <Button type="button" variant="outline" onClick={() => setIsOpen(false)} className="border-slate-600">
                  Cancel
                </Button>
                <Button type="submit" className="bg-blue-600 hover:bg-blue-700">
                  {editingId ? "Update" : "Create"}
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="flex gap-2 flex-wrap">
        {["all", "pending", "completed", "overdue"].map((f) => (
          <Button
            key={f}
            variant={filter === f ? "default" : "outline"}
            onClick={() => setFilter(f as any)}
            className={filter === f ? "bg-blue-600 hover:bg-blue-700" : "border-slate-600"}
          >
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </Button>
        ))}
      </div>

      <div className="space-y-3">
        {filteredTasks.length === 0 ? (
          <Card className="bg-slate-800 border-slate-700">
            <CardContent className="pt-6">
              <p className="text-slate-400 text-center">No tasks in this category</p>
            </CardContent>
          </Card>
        ) : (
          filteredTasks.map((task) => {
            const state = getTaskState(task);
            return (
              <Card key={task.id} className="bg-slate-800 border-slate-700 hover:border-slate-600 transition">
                <CardContent className="pt-6">
                  <div className="flex items-start gap-4">
                    <button
                      onClick={() => handleToggleComplete(task.id, task.completed)}
                      className="mt-1 flex-shrink-0 text-slate-400 hover:text-white transition"
                    >
                      {task.completed ? (
                        <CheckCircle2 className="w-6 h-6 text-green-500" />
                      ) : (
                        <Circle className="w-6 h-6" />
                      )}
                    </button>
                    <div className="flex-1 min-w-0">
                      <h3 className={`font-medium ${task.completed ? "line-through text-slate-500" : "text-white"}`}>
                        {task.title}
                      </h3>
                      {task.description && <p className="text-sm text-slate-400 mt-1">{task.description}</p>}
                      <div className="flex items-center gap-2 mt-2 text-xs text-slate-400">
                        {task.dueDate && <span>{new Date(task.dueDate).toLocaleDateString()}</span>}
                      </div>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      <span className={`text-xs px-2 py-1 rounded flex items-center gap-1 ${getStateColor(state)}`}>
                        {getStateIcon(state)}
                        {state}
                      </span>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => handleEdit(task)}
                        className="text-slate-400 hover:text-white"
                      >
                        <Edit2 className="w-4 h-4" />
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => handleDelete(task.id)}
                        className="text-slate-400 hover:text-red-400"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })
        )}
      </div>
    </div>
  );
}
