import { motion } from "framer-motion";
import { Check, Flame, Trophy } from "lucide-react";
import { cn } from "@/lib/utils";
import { Progress } from "@/components/ui/progress";
import sproutChar from "@assets/generated_images/a_cute_kawaii_plant_sprout_character.png";

interface HabitCardProps {
  id: string;
  title: string;
  streak: number;
  completed: boolean;
  color: "pink" | "green" | "lavender" | "blue";
  icon?: React.ReactNode;
  onToggle: () => void;
}

const colorMap = {
  pink: {
    bg: "bg-pink-50",
    border: "border-pink-200",
    progress: "bg-pink-400",
    icon: "bg-pink-100 text-pink-600",
  },
  green: {
    bg: "bg-green-50",
    border: "border-green-200",
    progress: "bg-green-400",
    icon: "bg-green-100 text-green-600",
  },
  lavender: {
    bg: "bg-purple-50",
    border: "border-purple-200",
    progress: "bg-purple-400",
    icon: "bg-purple-100 text-purple-600",
  },
  blue: {
    bg: "bg-blue-50",
    border: "border-blue-200",
    progress: "bg-blue-400",
    icon: "bg-blue-100 text-blue-600",
  },
};

export function HabitCard({
  id,
  title,
  streak,
  completed,
  color,
  icon,
  onToggle,
}: HabitCardProps) {
  const styles = colorMap[color];

  return (
    <motion.div
      layout
      className={cn(
        "relative overflow-hidden rounded-3xl border-2 p-5 transition-all duration-300 cursor-pointer group",
        styles.bg,
        styles.border,
        completed ? "ring-4 ring-offset-2 ring-offset-white ring-green-200 border-green-300" : "hover:shadow-md"
      )}
      onClick={onToggle}
      data-testid={`card-habit-${id}`}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className={cn("w-12 h-12 rounded-2xl flex items-center justify-center text-xl shadow-sm", styles.icon)}>
            {icon}
          </div>
          <div>
            <h3 className="font-bold text-lg text-gray-800 leading-tight">{title}</h3>
            <div className="flex items-center gap-1.5 text-sm text-gray-500 font-medium mt-1">
              <Flame className={cn("w-4 h-4", streak > 0 ? "text-orange-400 fill-orange-400" : "text-gray-300")} />
              <span>{streak} day streak</span>
            </div>
          </div>
        </div>
        
        <div className={cn(
          "w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all duration-300",
          completed 
            ? "bg-green-400 border-green-400 text-white scale-110" 
            : "bg-white border-gray-200 group-hover:border-gray-300"
        )}>
          {completed && <Check className="w-5 h-5 stroke-[3]" />}
        </div>
      </div>

      <div className="relative pt-2">
        <div className="flex justify-between text-xs font-bold text-gray-400 mb-1.5 uppercase tracking-wide">
          <span>Weekly Goal</span>
          <span>80%</span>
        </div>
        <div className="h-3 bg-white rounded-full overflow-hidden border border-white/50">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: "80%" }}
            className={cn("h-full rounded-full", styles.progress)}
          />
        </div>
      </div>

      {/* Growth Character for high streaks */}
      {streak > 5 && (
        <motion.img
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          src={sproutChar}
          alt="Growth"
          className="absolute -bottom-2 -right-2 w-16 h-16 opacity-80 pointer-events-none"
        />
      )}
    </motion.div>
  );
}
