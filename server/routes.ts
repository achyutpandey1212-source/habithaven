import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertHabitSchema, insertTaskSchema, insertMoodSchema, insertNoteSchema, insertTimerSettingsSchema, insertHabitCompletionSchema } from "@shared/schema";
import { fromZodError } from "zod-validation-error";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  // Middleware to simulate logged-in user (for prototype)
  const DEFAULT_USER_ID = "demo-user";
  
  // Habits
  app.get("/api/habits", async (req, res) => {
    try {
      const habits = await storage.getHabits(DEFAULT_USER_ID);
      res.json(habits);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch habits" });
    }
  });

  app.post("/api/habits", async (req, res) => {
    try {
      const parsed = insertHabitSchema.safeParse({ ...req.body, userId: DEFAULT_USER_ID });
      if (!parsed.success) {
        return res.status(400).json({ error: fromZodError(parsed.error).toString() });
      }
      const habit = await storage.createHabit(parsed.data);
      res.json(habit);
    } catch (error) {
      res.status(500).json({ error: "Failed to create habit" });
    }
  });

  app.patch("/api/habits/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const habit = await storage.updateHabit(id, req.body);
      if (!habit) {
        return res.status(404).json({ error: "Habit not found" });
      }
      res.json(habit);
    } catch (error) {
      res.status(500).json({ error: "Failed to update habit" });
    }
  });

  app.delete("/api/habits/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      await storage.deleteHabit(id);
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ error: "Failed to delete habit" });
    }
  });

  // Habit Completions
  app.get("/api/habits/:id/completions", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const completions = await storage.getHabitCompletions(id);
      res.json(completions);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch completions" });
    }
  });

  app.post("/api/habits/:id/complete", async (req, res) => {
    try {
      const habitId = parseInt(req.params.id);
      const { date } = req.body;
      const parsed = insertHabitCompletionSchema.safeParse({ habitId, completedAt: date || new Date().toISOString().split('T')[0] });
      if (!parsed.success) {
        return res.status(400).json({ error: fromZodError(parsed.error).toString() });
      }
      const completion = await storage.createHabitCompletion(parsed.data);
      res.json(completion);
    } catch (error) {
      res.status(500).json({ error: "Failed to complete habit" });
    }
  });

  app.delete("/api/habits/:id/complete", async (req, res) => {
    try {
      const habitId = parseInt(req.params.id);
      const { date } = req.body;
      await storage.deleteHabitCompletion(habitId, date || new Date().toISOString().split('T')[0]);
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ error: "Failed to uncomplete habit" });
    }
  });

  // Tasks
  app.get("/api/tasks", async (req, res) => {
    try {
      const date = req.query.date as string | undefined;
      const tasks = await storage.getTasks(DEFAULT_USER_ID, date);
      res.json(tasks);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch tasks" });
    }
  });

  app.post("/api/tasks", async (req, res) => {
    try {
      const parsed = insertTaskSchema.safeParse({ ...req.body, userId: DEFAULT_USER_ID });
      if (!parsed.success) {
        return res.status(400).json({ error: fromZodError(parsed.error).toString() });
      }
      const task = await storage.createTask(parsed.data);
      res.json(task);
    } catch (error) {
      res.status(500).json({ error: "Failed to create task" });
    }
  });

  app.patch("/api/tasks/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const task = await storage.updateTask(id, req.body);
      if (!task) {
        return res.status(404).json({ error: "Task not found" });
      }
      res.json(task);
    } catch (error) {
      res.status(500).json({ error: "Failed to update task" });
    }
  });

  app.delete("/api/tasks/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      await storage.deleteTask(id);
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ error: "Failed to delete task" });
    }
  });

  // Moods
  app.get("/api/moods", async (req, res) => {
    try {
      const moods = await storage.getMoods(DEFAULT_USER_ID);
      res.json(moods);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch moods" });
    }
  });

  app.post("/api/moods", async (req, res) => {
    try {
      const parsed = insertMoodSchema.safeParse({ ...req.body, userId: DEFAULT_USER_ID });
      if (!parsed.success) {
        return res.status(400).json({ error: fromZodError(parsed.error).toString() });
      }
      const mood = await storage.createMood(parsed.data);
      res.json(mood);
    } catch (error) {
      res.status(500).json({ error: "Failed to create mood" });
    }
  });

  // Notes
  app.get("/api/notes", async (req, res) => {
    try {
      const notes = await storage.getNotes(DEFAULT_USER_ID);
      res.json(notes);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch notes" });
    }
  });

  app.post("/api/notes", async (req, res) => {
    try {
      const parsed = insertNoteSchema.safeParse({ ...req.body, userId: DEFAULT_USER_ID });
      if (!parsed.success) {
        return res.status(400).json({ error: fromZodError(parsed.error).toString() });
      }
      const note = await storage.createNote(parsed.data);
      res.json(note);
    } catch (error) {
      res.status(500).json({ error: "Failed to create note" });
    }
  });

  app.patch("/api/notes/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const note = await storage.updateNote(id, req.body);
      if (!note) {
        return res.status(404).json({ error: "Note not found" });
      }
      res.json(note);
    } catch (error) {
      res.status(500).json({ error: "Failed to update note" });
    }
  });

  app.delete("/api/notes/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      await storage.deleteNote(id);
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ error: "Failed to delete note" });
    }
  });

  // Timer Settings
  app.get("/api/timer-settings", async (req, res) => {
    try {
      const settings = await storage.getTimerSettings(DEFAULT_USER_ID);
      res.json(settings || { workDuration: 25, shortBreak: 5, longBreak: 15 });
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch timer settings" });
    }
  });

  app.post("/api/timer-settings", async (req, res) => {
    try {
      const parsed = insertTimerSettingsSchema.safeParse({ ...req.body, userId: DEFAULT_USER_ID });
      if (!parsed.success) {
        return res.status(400).json({ error: fromZodError(parsed.error).toString() });
      }
      const settings = await storage.upsertTimerSettings(parsed.data);
      res.json(settings);
    } catch (error) {
      res.status(500).json({ error: "Failed to save timer settings" });
    }
  });

  // Analytics endpoint for Growth tab
  app.get("/api/analytics", async (req, res) => {
    try {
      const habits = await storage.getHabits(DEFAULT_USER_ID);
      const moods = await storage.getMoods(DEFAULT_USER_ID);
      const tasks = await storage.getTasks(DEFAULT_USER_ID);
      
      // Calculate analytics
      const totalHabits = habits.reduce((sum, h) => sum + h.streak, 0);
      const avgStreak = habits.length > 0 ? Math.floor(totalHabits / habits.length) : 0;
      const maxStreak = Math.max(...habits.map(h => h.streak), 0);
      
      res.json({
        totalHabits,
        avgStreak,
        maxStreak,
        moodCount: moods.length,
        taskCount: tasks.length,
        habits: habits.length
      });
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch analytics" });
    }
  });

  return httpServer;
}
