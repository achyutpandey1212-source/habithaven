import { useState } from "react";
import { format } from "date-fns";
import { Calendar as CalendarIcon, Clock, MoreHorizontal, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";

interface Task {
  id: string;
  text: string;
  time: string;
  completed: boolean;
  category: "work" | "personal" | "health";
}

export function SchedulePlanner() {
  const [tasks, setTasks] = useState<Task[]>([
    { id: "1", text: "Morning Yoga", time: "07:00 AM", completed: true, category: "health" },
    { id: "2", text: "Deep Work Session", time: "09:00 AM", completed: false, category: "work" },
    { id: "3", text: "Lunch Break", time: "12:30 PM", completed: false, category: "personal" },
    { id: "4", text: "Team Meeting", time: "02:00 PM", completed: false, category: "work" },
  ]);

  const toggleTask = (id: string) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const categories = {
    work: "bg-blue-100 text-blue-700",
    personal: "bg-pink-100 text-pink-700",
    health: "bg-green-100 text-green-700",
  };

  return (
    <div className="bg-white rounded-[2rem] p-6 shadow-sm border border-gray-100 h-full flex flex-col">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-display font-bold text-gray-800">Today's Plan</h2>
          <div className="flex items-center gap-2 text-gray-500 mt-1 text-sm">
            <CalendarIcon className="w-4 h-4" />
            <span>{format(new Date(), "EEEE, MMMM do")}</span>
          </div>
        </div>
        <Button size="icon" variant="ghost" className="rounded-full hover:bg-gray-100">
          <MoreHorizontal className="w-5 h-5 text-gray-400" />
        </Button>
      </div>

      <div className="flex-1 min-h-0">
        <ScrollArea className="h-full pr-4">
          <div className="space-y-3">
            {tasks.map((task) => (
              <div
                key={task.id}
                className={cn(
                  "group flex items-center gap-4 p-4 rounded-2xl border border-transparent transition-all hover:border-gray-100 hover:bg-gray-50/50",
                  task.completed && "opacity-60"
                )}
              >
                <div className="flex flex-col items-center gap-1 min-w-[60px]">
                  <span className="text-xs font-bold text-gray-400">{task.time.split(' ')[0]}</span>
                  <span className="text-[10px] font-medium text-gray-300 uppercase">{task.time.split(' ')[1]}</span>
                </div>
                
                <div className="h-10 w-[2px] bg-gray-100 rounded-full" />
                
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className={cn("text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider", categories[task.category])}>
                      {task.category}
                    </span>
                  </div>
                  <p className={cn("font-medium text-gray-700 transition-all", task.completed && "line-through text-gray-400")}>
                    {task.text}
                  </p>
                </div>

                <Checkbox 
                  checked={task.completed}
                  onCheckedChange={() => toggleTask(task.id)}
                  className="w-6 h-6 rounded-full border-2 data-[state=checked]:bg-green-400 data-[state=checked]:border-green-400"
                />
              </div>
            ))}
            
            <Button 
              variant="outline" 
              className="w-full rounded-2xl border-dashed border-2 h-12 text-gray-400 hover:text-primary hover:border-primary hover:bg-primary/5 mt-2"
            >
              <Plus className="w-4 h-4 mr-2" />
              Add New Task
            </Button>
          </div>
        </ScrollArea>
      </div>
    </div>
  );
}
