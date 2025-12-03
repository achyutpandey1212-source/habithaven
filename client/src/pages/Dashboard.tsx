import { useState } from "react";
import { Layout } from "@/components/Layout";
import { HabitCard } from "@/components/HabitCard";
import { SchedulePlanner } from "@/components/SchedulePlanner";
import { CalendarHeatmap } from "@/components/CalendarHeatmap";
import { MoodTracker } from "@/components/MoodTracker";
import { FocusTimer } from "@/components/FocusTimer";
import { Heart, Code, Dumbbell, Video } from "lucide-react";
import { motion } from "framer-motion";
import starChar from "@assets/generated_images/a_cute_kawaii_star_character.png";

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
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Welcome Section */}
        <div className="lg:col-span-12 mb-4">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gradient-to-r from-indigo-50 via-purple-50 to-pink-50 rounded-[2.5rem] p-8 sm:p-10 relative overflow-hidden shadow-sm border border-white/60"
          >
            <div className="relative z-10 max-w-2xl">
              <h1 className="text-3xl sm:text-4xl font-display font-bold text-gray-800 mb-4 leading-tight">
                Good Morning, <span className="text-primary">Alex!</span> <br/>
                Ready to grow today?
              </h1>
              <p className="text-gray-600 text-lg max-w-md">
                You're on a <span className="font-bold text-secondary-foreground">5 day streak</span> overall! Keep up the amazing work.
              </p>
            </div>
            
            {/* Decorative background elements */}
            <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-white/40 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4 pointer-events-none"></div>
            <div className="absolute bottom-0 left-1/4 w-[300px] h-[300px] bg-secondary/20 rounded-full blur-3xl translate-y-1/2 pointer-events-none"></div>
            
            <motion.img 
              initial={{ scale: 0.8, rotate: -10, opacity: 0 }}
              animate={{ scale: 1, rotate: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              src={starChar} 
              alt="Star Character" 
              className="absolute right-4 sm:right-12 bottom-0 w-32 sm:w-48 drop-shadow-xl"
            />
          </motion.div>
        </div>

        {/* Left Column: Habits */}
        <div className="lg:col-span-8 space-y-8">
          {/* Mood & Focus Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
             <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }}>
               <MoodTracker />
             </motion.div>
             <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 }}>
               <FocusTimer />
             </motion.div>
          </div>

          <div>
            <h2 className="text-xl font-display font-bold text-gray-800 mb-6 flex items-center gap-2">
              <span className="w-2 h-8 bg-primary rounded-full"></span>
              Daily Habits
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {habits.map((habit, index) => (
                <motion.div
                  key={habit.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <HabitCard
                    {...habit}
                    onToggle={() => toggleHabit(habit.id)}
                  />
                </motion.div>
              ))}
            </div>
          </div>

          {/* Stats / Extra Section */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="bg-white rounded-[2rem] p-6 shadow-sm border border-gray-100 flex flex-col justify-center items-center text-center">
              <div className="w-16 h-16 rounded-full bg-orange-100 flex items-center justify-center mb-3 text-3xl">🔥</div>
              <h3 className="text-3xl font-bold text-gray-800 mb-1">12</h3>
              <p className="text-gray-500 font-medium">Best Streak</p>
            </div>
            <div className="bg-white rounded-[2rem] p-6 shadow-sm border border-gray-100 flex flex-col justify-center items-center text-center">
               <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center mb-3 text-3xl">💎</div>
              <h3 className="text-3xl font-bold text-gray-800 mb-1">85%</h3>
              <p className="text-gray-500 font-medium">Completion Rate</p>
            </div>
          </div>
        </div>

        {/* Right Column: Schedule & Calendar */}
        <div className="lg:col-span-4 space-y-6">
          <SchedulePlanner />
          <CalendarHeatmap />
        </div>

      </div>
    </Layout>
  );
}
