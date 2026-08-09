import { useState, useRef, useEffect } from "react";
import { trpc } from "@/lib/trpc";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Streamdown } from "streamdown";
import { Send, Loader2 } from "lucide-react";
import { toast } from "sonner";

export default function AIMentor() {
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { data: history = [] } = trpc.aiMentor.history.useQuery();
  const chatMutation = trpc.aiMentor.chat.useMutation();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [history]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;

    const userMessage = message;
    setMessage("");
    setIsLoading(true);

    try {
      const result = await chatMutation.mutateAsync({ message: userMessage });
      toast.success("Message sent to AI Mentor");
    } catch (error) {
      toast.error("Failed to send message to AI Mentor");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6 h-full flex flex-col">
      <div>
        <h1 className="text-3xl font-bold text-white">AI Mentor</h1>
        <p className="text-slate-400">Get personalized guidance based on your tasks and goals</p>
      </div>

      <Card className="bg-slate-800 border-slate-700 flex-1 flex flex-col">
        <CardHeader>
        <CardTitle className="text-white flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-gradient-to-r from-violet-500 to-teal-500 animate-pulse"></div>
          NEXORA AI Mentor (Powered by Gemini)
        </CardTitle>
        </CardHeader>
        <CardContent className="flex-1 flex flex-col">
          <div className="flex-1 overflow-y-auto space-y-4 mb-4 pr-2">
            {history.length === 0 ? (
              <div className="flex items-center justify-center h-full text-slate-400">
                <div className="text-center">
                  <p className="text-lg font-medium mb-2">Start a conversation with your AI Mentor</p>
                  <p className="text-sm">Ask for study plans, productivity tips, or goal strategies</p>
                </div>
              </div>
            ) : (
              history.map((msg, idx) => (
                <div
                  key={idx}
                  className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                      msg.role === "user"
                        ? "bg-blue-600 text-white rounded-br-none"
                        : "bg-slate-700 text-slate-100 rounded-bl-none"
                    }`}
                  >
                    {msg.role === "user" ? (
                      <p className="text-sm">{msg.content}</p>
                    ) : (
                      <Streamdown className="text-sm prose-sm dark prose-invert">
                        {msg.content}
                      </Streamdown>
                    )}
                  </div>
                </div>
              ))
            )}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-slate-700 text-slate-100 px-4 py-2 rounded-lg rounded-bl-none flex items-center gap-2">
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span className="text-sm">Thinking...</span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <form onSubmit={handleSendMessage} className="flex gap-2">
            <Input
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Ask your AI Mentor..."
              disabled={isLoading}
              className="bg-slate-700 border-slate-600 text-white placeholder-slate-400"
            />
            <Button
              type="submit"
              disabled={isLoading || !message.trim()}
              className="bg-gradient-to-r from-violet-600 to-teal-500 hover:from-violet-700 hover:to-teal-600"
            >
              <Send className="w-4 h-4" />
            </Button>
          </form>
        </CardContent>
      </Card>

      <Card className="bg-slate-800 border-slate-700">
        <CardHeader>
          <CardTitle className="text-sm text-slate-300">Context Information</CardTitle>
        </CardHeader>
        <CardContent className="text-xs text-slate-400 space-y-2">
          <p>The AI Mentor has access to:</p>
          <ul className="list-disc list-inside space-y-1 ml-2">
            <li>Your active tasks and their completion status</li>
            <li>Your long-term goals and progress percentages</li>
            <li>Your target dates and deadlines</li>
          </ul>
          <p className="mt-3 text-slate-500">This context helps the AI provide personalized, actionable guidance.</p>
        </CardContent>
      </Card>
    </div>
  );
}
