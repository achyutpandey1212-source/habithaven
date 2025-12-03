import { useState } from "react";
import { format } from "date-fns";
import { Calendar as CalendarIcon, MoreHorizontal, Plus, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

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

  const [newTask, setNewTask] = useState<{ text: string; time: string; category: "work" | "personal" | "health" }>({
    text: "",
    time: "09:00 AM",
    category: "personal"
  });
  
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const toggleTask = (id: string) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const addTask = () => {
    if (!newTask.text) return;
    
    const task: Task = {
      id: Date.now().toString(),
      text: newTask.text,
      time: newTask.time,
      completed: false,
      category: newTask.category
    };
    
    setTasks([...tasks, task].sort((a, b) => a.time.localeCompare(b.time)));
    setNewTask({ text: "", time: "09:00 AM", category: "personal" });
    setIsDialogOpen(false);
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
            
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <Button 
                  variant="outline" 
                  className="w-full rounded-2xl border-dashed border-2 h-12 text-gray-400 hover:text-primary hover:border-primary hover:bg-primary/5 mt-2"
                  data-testid="button-add-task"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Add New Task
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[425px] bg-white rounded-3xl">
                <DialogHeader>
                  <DialogTitle>Add New Task</DialogTitle>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                  <div className="grid gap-2">
                    <label htmlFor="task" className="text-sm font-medium text-gray-500">Task Name</label>
                    <Input
                      id="task"
                      value={newTask.text}
                      onChange={(e) => setNewTask({ ...newTask, text: e.target.value })}
                      placeholder="e.g., Read for 30 mins"
                      className="rounded-xl"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="grid gap-2">
                      <label className="text-sm font-medium text-gray-500">Time</label>
                      <Select 
                        value={newTask.time} 
                        onValueChange={(val) => setNewTask({ ...newTask, time: val })}
                      >
                        <SelectTrigger className="rounded-xl">
                          <SelectValue placeholder="Select time" />
                        </SelectTrigger>
                        <SelectContent>
                          {Array.from({ length: 12 }, (_, i) => i + 1).map((h) => (
                             ["AM", "PM"].map((p) => {
                               const t = `${h.toString().padStart(2, '0')}:00 ${p}`;
                               return <SelectItem key={t} value={t}>{t}</SelectItem>
                             })
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="grid gap-2">
                      <label className="text-sm font-medium text-gray-500">Category</label>
                      <Select 
                         value={newTask.category}
                         onValueChange={(val: any) => setNewTask({ ...newTask, category: val })}
                      >
                        <SelectTrigger className="rounded-xl">
                          <SelectValue placeholder="Select category" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="work">Work</SelectItem>
                          <SelectItem value="personal">Personal</SelectItem>
                          <SelectItem value="health">Health</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>
                <Button onClick={addTask} className="w-full rounded-xl font-bold">Add Task</Button>
              </DialogContent>
            </Dialog>
          </div>
        </ScrollArea>
      </div>
    </div>
  );
}
