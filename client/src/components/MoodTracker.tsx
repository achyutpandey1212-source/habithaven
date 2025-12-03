import { useState } from "react";
import { motion } from "framer-motion";
import { Smile, Meh, Frown, Zap, Coffee } from "lucide-react";

const MOODS = [
  { icon: Zap, label: "Energetic", color: "bg-yellow-400 text-yellow-900" },
  { icon: Smile, label: "Happy", color: "bg-green-400 text-green-900" },
  { icon: Coffee, label: "Calm", color: "bg-blue-400 text-blue-900" },
  { icon: Meh, label: "Okay", color: "bg-gray-400 text-gray-900" },
  { icon: Frown, label: "Down", color: "bg-indigo-400 text-indigo-900" },
];

export function MoodTracker() {
  const [selectedMood, setSelectedMood] = useState<string | null>(null);

  return (
    <div className="bg-white rounded-[2rem] p-6 shadow-sm border border-gray-100">
      <h3 className="text-lg font-display font-bold text-gray-800 mb-4">How are you feeling?</h3>
      <div className="flex justify-between gap-2">
        {MOODS.map((mood) => (
          <motion.button
            key={mood.label}
            onClick={() => setSelectedMood(mood.label)}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className={`flex flex-col items-center gap-2 p-2 rounded-2xl transition-all ${
              selectedMood === mood.label ? "bg-gray-50 ring-2 ring-primary ring-offset-2" : "hover:bg-gray-50"
            }`}
          >
            <div className={`w-10 h-10 rounded-full flex items-center justify-center shadow-sm ${mood.color}`}>
              <mood.icon className="w-5 h-5" />
            </div>
            <span className={`text-xs font-medium ${selectedMood === mood.label ? "text-primary font-bold" : "text-gray-400"}`}>
              {mood.label}
            </span>
          </motion.button>
        ))}
      </div>
    </div>
  );
}
