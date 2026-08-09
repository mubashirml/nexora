import { useState } from "react";
import { trpc } from "@/lib/trpc";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Slider } from "@/components/ui/slider";
import { Progress } from "@/components/ui/progress";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Trash2, Edit2, Target, Plus } from "lucide-react";
import { toast } from "sonner";

export default function Goals() {
  const [isOpen, setIsOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [formData, setFormData] = useState({ title: "", description: "", progress: 0, targetDate: "" });

  const { data: goals = [], refetch } = trpc.goals.list.useQuery();
  const createMutation = trpc.goals.create.useMutation();
  const updateMutation = trpc.goals.update.useMutation();
  const deleteMutation = trpc.goals.delete.useMutation();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title.trim()) {
      toast.error("Goal title is required");
      return;
    }

    try {
      if (editingId) {
        await updateMutation.mutateAsync({
          id: editingId,
          title: formData.title,
          description: formData.description || undefined,
          progress: formData.progress,
          targetDate: formData.targetDate ? new Date(formData.targetDate) : undefined,
        });
        toast.success("Goal updated");
      } else {
        await createMutation.mutateAsync({
          title: formData.title,
          description: formData.description || undefined,
          progress: formData.progress,
          targetDate: formData.targetDate ? new Date(formData.targetDate) : undefined,
        });
        toast.success("Goal created");
      }
      setFormData({ title: "", description: "", progress: 0, targetDate: "" });
      setEditingId(null);
      setIsOpen(false);
      refetch();
    } catch (error) {
      toast.error("Failed to save goal");
    }
  };

  const handleProgressChange = async (goalId: number, newProgress: number) => {
    try {
      await updateMutation.mutateAsync({
        id: goalId,
        progress: newProgress,
      });
      refetch();
    } catch (error) {
      toast.error("Failed to update progress");
    }
  };

  const handleDelete = async (goalId: number) => {
    try {
      await deleteMutation.mutateAsync({ id: goalId });
      toast.success("Goal deleted");
      refetch();
    } catch (error) {
      toast.error("Failed to delete goal");
    }
  };

  const handleEdit = (goal: any) => {
    setEditingId(goal.id);
    setFormData({
      title: goal.title,
      description: goal.description || "",
      progress: goal.progress,
      targetDate: goal.targetDate ? new Date(goal.targetDate).toISOString().split("T")[0] : "",
    });
    setIsOpen(true);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-white">Goals</h1>
          <p className="text-slate-400">Track your long-term objectives and progress</p>
        </div>
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
          <DialogTrigger asChild>
            <Button
              onClick={() => {
                setEditingId(null);
                setFormData({ title: "", description: "", progress: 0, targetDate: "" });
              }}
              className="bg-purple-600 hover:bg-purple-700"
            >
              <Plus className="w-4 h-4 mr-2" />
              New Goal
            </Button>
          </DialogTrigger>
          <DialogContent className="bg-slate-800 border-slate-700">
            <DialogHeader>
              <DialogTitle className="text-white">{editingId ? "Edit Goal" : "Create Goal"}</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-sm font-medium text-slate-300">Title *</label>
                <Input
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="Goal title"
                  className="bg-slate-700 border-slate-600 text-white mt-1"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-slate-300">Description</label>
                <Textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Goal description"
                  className="bg-slate-700 border-slate-600 text-white mt-1"
                  rows={3}
                />
              </div>
              <div>
                <label className="text-sm font-medium text-slate-300">Progress: {formData.progress}%</label>
                <Slider
                  value={[formData.progress]}
                  onValueChange={(val) => setFormData({ ...formData, progress: val[0] })}
                  min={0}
                  max={100}
                  step={1}
                  className="mt-2"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-slate-300">Target Date</label>
                <Input
                  type="date"
                  value={formData.targetDate}
                  onChange={(e) => setFormData({ ...formData, targetDate: e.target.value })}
                  className="bg-slate-700 border-slate-600 text-white mt-1"
                />
              </div>
              <div className="flex gap-2 justify-end">
                <Button type="button" variant="outline" onClick={() => setIsOpen(false)} className="border-slate-600">
                  Cancel
                </Button>
                <Button type="submit" className="bg-purple-600 hover:bg-purple-700">
                  {editingId ? "Update" : "Create"}
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="space-y-4">
        {goals.length === 0 ? (
          <Card className="bg-slate-800 border-slate-700">
            <CardContent className="pt-6">
              <p className="text-slate-400 text-center">No goals yet. Create one to start tracking!</p>
            </CardContent>
          </Card>
        ) : (
          goals.map((goal) => (
            <Card key={goal.id} className="bg-slate-800 border-slate-700 hover:border-slate-600 transition">
              <CardContent className="pt-6">
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <Target className="w-5 h-5 text-purple-400" />
                        <h3 className="text-lg font-semibold text-white">{goal.title}</h3>
                      </div>
                      {goal.description && <p className="text-sm text-slate-400 mt-2">{goal.description}</p>}
                      {goal.targetDate && (
                        <p className="text-xs text-slate-500 mt-2">Target: {new Date(goal.targetDate).toLocaleDateString()}</p>
                      )}
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => handleEdit(goal)}
                        className="text-slate-400 hover:text-white"
                      >
                        <Edit2 className="w-4 h-4" />
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => handleDelete(goal.id)}
                        className="text-slate-400 hover:text-red-400"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-slate-300">Progress</span>
                      <span className="text-lg font-bold text-purple-400">{goal.progress}%</span>
                    </div>
                    <Progress value={goal.progress} className="h-3" />
                    <Slider
                      value={[goal.progress]}
                      onValueChange={(val) => handleProgressChange(goal.id, val[0])}
                      min={0}
                      max={100}
                      step={1}
                      className="mt-2"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
