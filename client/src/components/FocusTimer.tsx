import { useState, useEffect, useRef } from "react";
import { Play, Pause, RotateCcw, Timer, Settings2, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { cn } from "@/lib/utils";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";

export function FocusTimer() {
  // Settings
  const [workDuration, setWorkDuration] = useState(25);
  const [shortBreak, setShortBreak] = useState(5);
  const [longBreak, setLongBreak] = useState(15);
  
  // Timer State
  const [timeLeft, setTimeLeft] = useState(workDuration * 60);
  const [isActive, setIsActive] = useState(false);
  const [mode, setMode] = useState<"work" | "short" | "long">("work");
  
  // Refs for accurate interval
  const endTimeRef = useRef<number | null>(null);

  useEffect(() => {
    let interval: NodeJS.Timeout;

    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            setIsActive(false);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => clearInterval(interval);
  }, [isActive]);

  // Update timer when settings change (if not active)
  useEffect(() => {
    if (!isActive) {
      if (mode === "work") setTimeLeft(workDuration * 60);
      if (mode === "short") setTimeLeft(shortBreak * 60);
      if (mode === "long") setTimeLeft(longBreak * 60);
    }
  }, [workDuration, shortBreak, longBreak, mode]);

  const toggleTimer = () => setIsActive(!isActive);
  
  const resetTimer = () => {
    setIsActive(false);
    if (mode === "work") setTimeLeft(workDuration * 60);
    if (mode === "short") setTimeLeft(shortBreak * 60);
    if (mode === "long") setTimeLeft(longBreak * 60);
  };

  const switchMode = (newMode: "work" | "short" | "long") => {
    setMode(newMode);
    setIsActive(false);
    if (newMode === "work") setTimeLeft(workDuration * 60);
    if (newMode === "short") setTimeLeft(shortBreak * 60);
    if (newMode === "long") setTimeLeft(longBreak * 60);
  };

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  
  // Calculate progress percentage for SVG circle
  const totalTime = mode === "work" ? workDuration * 60 : mode === "short" ? shortBreak * 60 : longBreak * 60;
  const progress = ((totalTime - timeLeft) / totalTime) * 100;
  const radius = 120;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <div className="bg-white rounded-[2rem] p-6 shadow-sm border border-gray-100 flex flex-col items-center relative overflow-hidden h-full justify-between">
      {/* Top Bar */}
      <div className="flex items-center justify-between w-full mb-4 relative z-10">
        <div className="flex items-center gap-2">
          <Timer className="w-5 h-5 text-gray-400" />
          <h3 className="text-lg font-display font-bold text-gray-800">Focus</h3>
        </div>
        
        <Dialog>
          <DialogTrigger asChild>
            <Button size="icon" variant="ghost" className="h-8 w-8 rounded-full hover:bg-gray-100">
              <Settings2 className="w-4 h-4 text-gray-400" />
            </Button>
          </DialogTrigger>
          <DialogContent className="bg-white rounded-3xl sm:max-w-[400px]">
            <DialogHeader>
              <DialogTitle>Timer Settings</DialogTitle>
            </DialogHeader>
            <div className="space-y-6 py-4">
              <div className="space-y-2">
                <div className="flex justify-between">
                  <Label>Work Duration</Label>
                  <span className="text-sm font-bold text-primary">{workDuration} min</span>
                </div>
                <Slider 
                  value={[workDuration]} 
                  onValueChange={(v) => setWorkDuration(v[0])} 
                  min={5} max={60} step={5} 
                  className="py-2"
                />
              </div>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <Label>Short Break</Label>
                  <span className="text-sm font-bold text-green-500">{shortBreak} min</span>
                </div>
                <Slider 
                  value={[shortBreak]} 
                  onValueChange={(v) => setShortBreak(v[0])} 
                  min={1} max={15} step={1} 
                />
              </div>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <Label>Long Break</Label>
                  <span className="text-sm font-bold text-blue-500">{longBreak} min</span>
                </div>
                <Slider 
                  value={[longBreak]} 
                  onValueChange={(v) => setLongBreak(v[0])} 
                  min={10} max={45} step={5} 
                />
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Timer Visualization */}
      <div className="relative flex items-center justify-center mb-6">
        {/* SVG Circle Background */}
        <svg className="transform -rotate-90 w-64 h-64">
          <circle
            cx="128"
            cy="128"
            r={radius} // Use smaller radius to fit
            stroke="currentColor"
            strokeWidth="8"
            fill="transparent"
            className="text-gray-100"
            style={{ r: "110px" }} // Override radius to fit in 256px box
          />
          <circle
            cx="128"
            cy="128"
            r={radius}
            stroke="currentColor"
            strokeWidth="8"
            fill="transparent"
            strokeDasharray={circumference} // Update based on r=110 (approx 691)
            strokeDashoffset={circumference - (progress / 100) * circumference} // Update calc
            strokeLinecap="round"
            className={cn(
              "transition-all duration-1000 ease-linear",
              mode === "work" ? "text-primary" : mode === "short" ? "text-green-400" : "text-blue-400"
            )}
            style={{ 
              r: "110px",
              strokeDasharray: 691,
              strokeDashoffset: 691 - (progress / 100) * 691
            }}
          />
        </svg>
        
        <div className="absolute flex flex-col items-center">
          <div className="text-6xl font-mono font-bold text-gray-800 tracking-tighter">
            {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
          </div>
          <span className="text-sm font-bold uppercase tracking-widest text-gray-400 mt-2">
            {mode === "work" ? "Focus Time" : "Break Time"}
          </span>
        </div>
      </div>

      {/* Controls */}
      <div className="flex gap-4 mb-6">
        <Button
          size="lg"
          className={cn(
            "h-14 w-14 rounded-full shadow-lg transition-all hover:scale-105", 
            isActive 
              ? "bg-white border-2 border-yellow-400 text-yellow-500 hover:bg-yellow-50" 
              : "bg-gray-900 text-white hover:bg-gray-800"
          )}
          onClick={toggleTimer}
        >
          {isActive ? <Pause className="w-6 h-6 fill-current" /> : <Play className="w-6 h-6 fill-current ml-1" />}
        </Button>
        <Button
          size="lg"
          variant="outline"
          className="h-14 w-14 rounded-full border-2 hover:bg-gray-50"
          onClick={resetTimer}
        >
          <RotateCcw className="w-5 h-5 text-gray-500" />
        </Button>
      </div>

      {/* Mode Switcher */}
      <div className="flex bg-gray-100 p-1 rounded-full w-full">
        {[
          { id: "work", label: "Focus" },
          { id: "short", label: "Short" },
          { id: "long", label: "Long" },
        ].map((m) => (
          <button
            key={m.id}
            onClick={() => switchMode(m.id as any)}
            className={cn(
              "flex-1 py-2 rounded-full text-xs font-bold transition-all",
              mode === m.id ? "bg-white shadow-sm text-gray-800" : "text-gray-400 hover:text-gray-600"
            )}
          >
            {m.label}
          </button>
        ))}
      </div>
    </div>
  );
}
