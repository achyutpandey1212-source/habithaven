import { useState } from "react";
import { Layout } from "@/components/Layout";
import { HabitCard } from "@/components/HabitCard";
import { SchedulePlanner } from "@/components/SchedulePlanner";
import { CalendarHeatmap } from "@/components/CalendarHeatmap";
import { MoodTracker } from "@/components/MoodTracker";
import { FocusTimer } from "@/components/FocusTimer";
import { Heart, Code, Dumbbell, Video, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import starChar from "@assets/generated_images/a_cute_kawaii_star_character.png";
import { Button } from "@/components/ui/button";

export default function Dashboard() {
  const [habits, setHabits] = useState([
    { id: "1", title: "Celibacy / NoFap", streak: 12, completed: true, color: "pink" as const, icon: <Heart className="w-6 h-6" /> },
    { id: "2", title: "Coding Practice", streak: 5, completed: false, color: "blue" as const, icon: <Code className="w-6 h-6" /> },
    { id: "3", title: "Daily Workout", streak: 21, completed: true, color: "green" as const, icon: <Dumbbell className="w-6 h-6" /> },
    { id: "4", title: "Content Creation", streak: 3, completed: false, color: "lavender" as const, icon: <Video className="w-6 h-6" /> },
  ]);

  const toggleHabit = (id: string) => {
    setHabits(habits.map(h => h.id === id ? { ...h, completed: !h.completed } : h));
  };

  return (
    <Layout>
      <div className="max-w-[1600px] mx-auto space-y-6">
        
        {/* Hero / Welcome Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full bg-gradient-to-r from-indigo-50 via-purple-50 to-pink-50 rounded-[2.5rem] p-8 sm:p-12 relative overflow-hidden shadow-sm border border-white/60 flex flex-col sm:flex-row items-center justify-between"
        >
          <div className="relative z-10 max-w-2xl">
            <h1 className="text-3xl sm:text-5xl font-display font-bold text-gray-800 mb-4 leading-tight">
              Good Morning, <span className="text-primary">Alex!</span>
            </h1>
            <p className="text-gray-600 text-lg sm:text-xl max-w-md leading-relaxed">
              You're on a <span className="font-bold text-secondary-foreground bg-white/50 px-2 py-1 rounded-lg">5 day streak</span> overall! 
              <br/>Your focus score is up by 12% this week.
            </p>
            <Button className="mt-6 rounded-full px-8 py-6 text-lg font-bold shadow-lg bg-gray-900 text-white hover:bg-gray-800 transition-all hover:scale-105">
              Start Daily Review <ArrowUpRight className="ml-2 w-5 h-5" />
            </Button>
          </div>
          
          {/* Decorative background elements */}
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-white/40 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4 pointer-events-none"></div>
          <div className="absolute bottom-0 left-1/4 w-[400px] h-[400px] bg-secondary/20 rounded-full blur-3xl translate-y-1/2 pointer-events-none"></div>
          
          <motion.img 
            initial={{ scale: 0.8, rotate: -10, opacity: 0 }}
            animate={{ scale: 1, rotate: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            src={starChar} 
            alt="Star Character" 
            className="relative z-10 w-40 sm:w-64 drop-shadow-2xl mt-8 sm:mt-0 hover:rotate-12 transition-transform duration-500"
          />
        </motion.div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
          
          {/* LEFT COLUMN: Habits & Tools (8 cols) */}
          <div className="xl:col-span-8 space-y-6">
            
            {/* Daily Habits Grid */}
            <div>
              <div className="flex items-center justify-between mb-6 px-2">
                <h2 className="text-2xl font-display font-bold text-gray-800 flex items-center gap-3">
                  <div className="w-3 h-8 bg-primary rounded-full"></div>
                  Daily Habits
                </h2>
                <span className="text-sm font-bold text-gray-400 bg-white px-4 py-2 rounded-full border border-gray-100">
                  {habits.filter(h => h.completed).length} / {habits.length} Completed
                </span>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {habits.map((habit, index) => (
                  <motion.div
                    key={habit.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <HabitCard
                      {...habit}
                      onToggle={() => toggleHabit(habit.id)}
                    />
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Utility Belt: Mood & Focus */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
               <motion.div 
                 initial={{ opacity: 0, x: -20 }} 
                 animate={{ opacity: 1, x: 0 }} 
                 transition={{ delay: 0.3 }}
                 className="h-full"
               >
                 <MoodTracker />
               </motion.div>
               <motion.div 
                 initial={{ opacity: 0, x: 20 }} 
                 animate={{ opacity: 1, x: 0 }} 
                 transition={{ delay: 0.4 }}
                 className="h-full"
               >
                 <FocusTimer />
               </motion.div>
            </div>

          </div>

          {/* RIGHT COLUMN: Schedule & Insights (4 cols) */}
          <div className="xl:col-span-4 space-y-6 flex flex-col">
            <div className="flex-1 min-h-[500px]">
              <SchedulePlanner />
            </div>
            <div>
              <CalendarHeatmap />
            </div>
          </div>

        </div>
      </div>
    </Layout>
  );
}
