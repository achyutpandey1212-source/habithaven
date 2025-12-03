import { useState, useEffect } from "react";
import { Play, Pause, RotateCcw, Timer } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function FocusTimer() {
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isActive, setIsActive] = useState(false);
  const [isWork, setIsWork] = useState(true);

  useEffect(() => {
    let interval: NodeJS.Timeout;

    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      setIsActive(false);
      // Play sound here ideally
    }

    return () => clearInterval(interval);
  }, [isActive, timeLeft]);

  const toggleTimer = () => setIsActive(!isActive);
  
  const resetTimer = () => {
    setIsActive(false);
    setTimeLeft(isWork ? 25 * 60 : 5 * 60);
  };

  const toggleMode = () => {
    setIsWork(!isWork);
    setIsActive(false);
    setTimeLeft(!isWork ? 25 * 60 : 5 * 60);
  };

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  return (
    <div className="bg-white rounded-[2rem] p-6 shadow-sm border border-gray-100 flex flex-col items-center relative overflow-hidden">
      <div className={cn("absolute top-0 left-0 w-full h-1 transition-colors", isWork ? "bg-primary" : "bg-green-400")} />
      
      <div className="flex items-center gap-2 mb-6">
        <Timer className="w-5 h-5 text-gray-400" />
        <h3 className="text-lg font-display font-bold text-gray-800">Focus Timer</h3>
      </div>

      <div className="text-5xl font-mono font-bold text-gray-800 mb-6 tracking-wider">
        {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
      </div>

      <div className="flex gap-3 mb-6">
        <Button
          size="icon"
          className={cn("w-12 h-12 rounded-full shadow-md", isActive ? "bg-yellow-400 hover:bg-yellow-500" : "bg-primary hover:bg-primary/90")}
          onClick={toggleTimer}
        >
          {isActive ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 ml-1" />}
        </Button>
        <Button
          size="icon"
          variant="secondary"
          className="w-12 h-12 rounded-full shadow-sm"
          onClick={resetTimer}
        >
          <RotateCcw className="w-5 h-5" />
        </Button>
      </div>

      <button 
        onClick={toggleMode}
        className="text-xs font-bold uppercase tracking-widest text-gray-400 hover:text-primary transition-colors"
      >
        Switch to {isWork ? "Break" : "Work"}
      </button>
    </div>
  );
}
