import { db } from "./db";
import { 
  users, habits, habitCompletions, tasks, moods, notes, timerSettings,
  type User, type InsertUser, 
  type Habit, type InsertHabit,
  type HabitCompletion, type InsertHabitCompletion,
  type Task, type InsertTask,
  type Mood, type InsertMood,
  type Note, type InsertNote,
  type TimerSettings, type InsertTimerSettings
} from "@shared/schema";
import { eq, and, desc, sql, gte } from "drizzle-orm";

export interface IStorage {
  // Users
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUser(id: string, updates: Partial<InsertUser>): Promise<User | undefined>;

  // Habits
  getHabits(userId: string): Promise<Habit[]>;
  createHabit(habit: InsertHabit): Promise<Habit>;
  updateHabit(id: number, updates: Partial<InsertHabit>): Promise<Habit | undefined>;
  deleteHabit(id: number): Promise<void>;
  
  // Habit Completions
  getHabitCompletions(habitId: number, startDate?: string): Promise<HabitCompletion[]>;
  createHabitCompletion(completion: InsertHabitCompletion): Promise<HabitCompletion>;
  deleteHabitCompletion(habitId: number, date: string): Promise<void>;
  
  // Tasks
  getTasks(userId: string, date?: string): Promise<Task[]>;
  createTask(task: InsertTask): Promise<Task>;
  updateTask(id: number, updates: Partial<Task>): Promise<Task | undefined>;
  deleteTask(id: number): Promise<void>;
  
  // Moods
  getMoods(userId: string, startDate?: string): Promise<Mood[]>;
  createMood(mood: InsertMood): Promise<Mood>;
  
  // Notes
  getNotes(userId: string): Promise<Note[]>;
  createNote(note: InsertNote): Promise<Note>;
  updateNote(id: number, updates: Partial<InsertNote>): Promise<Note | undefined>;
  deleteNote(id: number): Promise<void>;
  
  // Timer Settings
  getTimerSettings(userId: string): Promise<TimerSettings | undefined>;
  upsertTimerSettings(settings: InsertTimerSettings): Promise<TimerSettings>;
}

export class DatabaseStorage implements IStorage {
  // Users
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db.insert(users).values(insertUser).returning();
    return user;
  }

  async updateUser(id: string, updates: Partial<InsertUser>): Promise<User | undefined> {
    const [user] = await db.update(users).set(updates).where(eq(users.id, id)).returning();
    return user;
  }

  // Habits
  async getHabits(userId: string): Promise<Habit[]> {
    return db.select().from(habits).where(eq(habits.userId, userId)).orderBy(habits.createdAt);
  }

  async createHabit(habit: InsertHabit): Promise<Habit> {
    const [newHabit] = await db.insert(habits).values(habit).returning();
    return newHabit;
  }

  async updateHabit(id: number, updates: Partial<InsertHabit>): Promise<Habit | undefined> {
    const [habit] = await db.update(habits).set(updates).where(eq(habits.id, id)).returning();
    return habit;
  }

  async deleteHabit(id: number): Promise<void> {
    await db.delete(habits).where(eq(habits.id, id));
  }

  // Habit Completions
  async getHabitCompletions(habitId: number, startDate?: string): Promise<HabitCompletion[]> {
    const query = db.select().from(habitCompletions).where(eq(habitCompletions.habitId, habitId));
    
    if (startDate) {
      return query.where(gte(habitCompletions.completedAt, startDate)).orderBy(desc(habitCompletions.completedAt));
    }
    
    return query.orderBy(desc(habitCompletions.completedAt));
  }

  async createHabitCompletion(completion: InsertHabitCompletion): Promise<HabitCompletion> {
    const [newCompletion] = await db.insert(habitCompletions).values(completion).returning();
    
    // Update streak
    const habit = await db.select().from(habits).where(eq(habits.id, completion.habitId)).limit(1);
    if (habit[0]) {
      await db.update(habits).set({ streak: habit[0].streak + 1 }).where(eq(habits.id, completion.habitId));
    }
    
    return newCompletion;
  }

  async deleteHabitCompletion(habitId: number, date: string): Promise<void> {
    await db.delete(habitCompletions).where(
      and(
        eq(habitCompletions.habitId, habitId),
        eq(habitCompletions.completedAt, date)
      )
    );
    
    // Decrease streak
    const habit = await db.select().from(habits).where(eq(habits.id, habitId)).limit(1);
    if (habit[0] && habit[0].streak > 0) {
      await db.update(habits).set({ streak: habit[0].streak - 1 }).where(eq(habits.id, habitId));
    }
  }

  // Tasks
  async getTasks(userId: string, date?: string): Promise<Task[]> {
    const query = db.select().from(tasks).where(eq(tasks.userId, userId));
    
    if (date) {
      return query.where(eq(tasks.scheduledFor, date)).orderBy(tasks.time);
    }
    
    return query.orderBy(tasks.scheduledFor, tasks.time);
  }

  async createTask(task: InsertTask): Promise<Task> {
    const [newTask] = await db.insert(tasks).values(task).returning();
    return newTask;
  }

  async updateTask(id: number, updates: Partial<Task>): Promise<Task | undefined> {
    const [task] = await db.update(tasks).set(updates).where(eq(tasks.id, id)).returning();
    return task;
  }

  async deleteTask(id: number): Promise<void> {
    await db.delete(tasks).where(eq(tasks.id, id));
  }

  // Moods
  async getMoods(userId: string, startDate?: string): Promise<Mood[]> {
    const query = db.select().from(moods).where(eq(moods.userId, userId));
    
    if (startDate) {
      return query.where(gte(moods.recordedAt, startDate)).orderBy(desc(moods.recordedAt));
    }
    
    return query.orderBy(desc(moods.recordedAt));
  }

  async createMood(mood: InsertMood): Promise<Mood> {
    const [newMood] = await db.insert(moods).values(mood).returning();
    return newMood;
  }

  // Notes
  async getNotes(userId: string): Promise<Note[]> {
    return db.select().from(notes).where(eq(notes.userId, userId)).orderBy(desc(notes.updatedAt));
  }

  async createNote(note: InsertNote): Promise<Note> {
    const [newNote] = await db.insert(notes).values(note).returning();
    return newNote;
  }

  async updateNote(id: number, updates: Partial<InsertNote>): Promise<Note | undefined> {
    const [note] = await db.update(notes).set({ ...updates, updatedAt: new Date() }).where(eq(notes.id, id)).returning();
    return note;
  }

  async deleteNote(id: number): Promise<void> {
    await db.delete(notes).where(eq(notes.id, id));
  }

  // Timer Settings
  async getTimerSettings(userId: string): Promise<TimerSettings | undefined> {
    const [settings] = await db.select().from(timerSettings).where(eq(timerSettings.userId, userId));
    return settings;
  }

  async upsertTimerSettings(settings: InsertTimerSettings): Promise<TimerSettings> {
    const existing = await this.getTimerSettings(settings.userId);
    
    if (existing) {
      const [updated] = await db.update(timerSettings)
        .set({ ...settings, updatedAt: new Date() })
        .where(eq(timerSettings.userId, settings.userId))
        .returning();
      return updated;
    }
    
    const [created] = await db.insert(timerSettings).values(settings).returning();
    return created;
  }
}

export const storage = new DatabaseStorage();
