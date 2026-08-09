import { COOKIE_NAME } from "@shared/const";
import { z } from "zod";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router } from "./_core/trpc";
import {
  getTasksByUserId,
  getGoalsByUserId,
  getChatMessagesByUserId,
  createTask,
  updateTask,
  deleteTask,
  createGoal,
  updateGoal,
  deleteGoal,
  addChatMessage,
} from "./db";

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  tasks: router({
    list: publicProcedure.query(async ({ ctx }) => {
      if (!ctx.user) return [];
      return getTasksByUserId(ctx.user.id);
    }),

    create: publicProcedure
      .input(
        z.object({
          title: z.string().min(1),
          description: z.string().optional(),
          dueDate: z.date().optional(),
        })
      )
      .mutation(async ({ ctx, input }) => {
        if (!ctx.user) throw new Error("Unauthorized");
        return createTask(ctx.user.id, input);
      }),

    update: publicProcedure
      .input(
        z.object({
          id: z.number(),
          title: z.string().optional(),
          description: z.string().optional(),
          completed: z.number().optional(),
          dueDate: z.date().optional(),
        })
      )
      .mutation(async ({ ctx, input }) => {
        if (!ctx.user) throw new Error("Unauthorized");
        const { id, ...data } = input;
        return updateTask(id, ctx.user.id, data);
      }),

    delete: publicProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ ctx, input }) => {
        if (!ctx.user) throw new Error("Unauthorized");
        return deleteTask(input.id, ctx.user.id);
      }),
  }),

  goals: router({
    list: publicProcedure.query(async ({ ctx }) => {
      if (!ctx.user) return [];
      return getGoalsByUserId(ctx.user.id);
    }),

    create: publicProcedure
      .input(
        z.object({
          title: z.string().min(1),
          description: z.string().optional(),
          progress: z.number().min(0).max(100).optional(),
          targetDate: z.date().optional(),
        })
      )
      .mutation(async ({ ctx, input }) => {
        if (!ctx.user) throw new Error("Unauthorized");
        return createGoal(ctx.user.id, input);
      }),

    update: publicProcedure
      .input(
        z.object({
          id: z.number(),
          title: z.string().optional(),
          description: z.string().optional(),
          progress: z.number().min(0).max(100).optional(),
          targetDate: z.date().optional(),
        })
      )
      .mutation(async ({ ctx, input }) => {
        if (!ctx.user) throw new Error("Unauthorized");
        const { id, ...data } = input;
        return updateGoal(id, ctx.user.id, data);
      }),

    delete: publicProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ ctx, input }) => {
        if (!ctx.user) throw new Error("Unauthorized");
        return deleteGoal(input.id, ctx.user.id);
      }),
  }),

  aiMentor: router({
    chat: publicProcedure
      .input(z.object({ message: z.string().min(1) }))
      .mutation(async ({ ctx, input }) => {
        if (!ctx.user) throw new Error("Unauthorized");
        const { invokeLLM } = await import("./_core/llm");

        const tasks = await getTasksByUserId(ctx.user.id);
        const goals = await getGoalsByUserId(ctx.user.id);
        await addChatMessage(ctx.user.id, "user", input.message);

        const tasksSummary = tasks
          .map(
            (t) =>
              `${t.title} (${t.completed ? "Completed" : "Pending"}${t.dueDate ? `, due ${t.dueDate.toLocaleDateString()}` : ""})`
          )
          .join("; ");

        const goalsSummary = goals
          .map(
            (g) =>
              `${g.title} (${g.progress}% complete${g.targetDate ? `, target ${g.targetDate.toLocaleDateString()}` : ""})`
          )
          .join("; ");

        const systemPrompt = `You are NEXORA's AI Mentor, a personal growth advisor built by ZaRion. You help users optimize their productivity, achieve their goals, and maintain focus. Provide actionable, personalized advice based on their tasks and goals. Be encouraging, strategic, and concise. Format your responses with clear structure and use markdown for emphasis.`;
        const contextStr = `User's Active Tasks: ${tasksSummary || "None"}. User's Active Goals: ${goalsSummary || "None"}.`;
        const userPrompt = `${contextStr}\n\nUser's question: ${input.message}`;

        try {
          const response = await invokeLLM({
            messages: [
              { role: "system", content: systemPrompt },
              { role: "user", content: userPrompt },
            ],
          });

          const assistantMessage =
            (typeof response.choices[0]?.message?.content === 'string'
              ? response.choices[0]?.message?.content
              : JSON.stringify(response.choices[0]?.message?.content)) || "I couldn't generate a response. Please try again.";
          await addChatMessage(ctx.user.id, "assistant", String(assistantMessage));

          return {
            success: true,
            response: assistantMessage,
          };
        } catch (error) {
          console.error("AI Mentor error:", error);
          throw new Error("Failed to get AI response");
        }
      }),

    history: publicProcedure.query(async ({ ctx }) => {
      if (!ctx.user) return [];
      return getChatMessagesByUserId(ctx.user.id);
    }),
  }),
});

export type AppRouter = typeof appRouter;
