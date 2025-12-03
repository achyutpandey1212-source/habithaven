import { DayPicker } from "react-day-picker";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import "react-day-picker/dist/style.css";

export function CalendarHeatmap() {
  const modifiers = {
    completed: [
      new Date(new Date().setDate(new Date().getDate() - 1)),
      new Date(new Date().setDate(new Date().getDate() - 2)),
      new Date(new Date().setDate(new Date().getDate() - 4)),
      new Date(new Date().setDate(new Date().getDate() - 5)),
    ],
    missed: [
      new Date(new Date().setDate(new Date().getDate() - 3)),
    ]
  };

  const modifiersStyles = {
    completed: { 
      backgroundColor: "var(--color-secondary)", 
      color: "var(--color-secondary-foreground)",
      fontWeight: "bold",
      borderRadius: "100%"
    },
    missed: {
      backgroundColor: "var(--color-destructive)",
      opacity: 0.2,
      color: "white",
      borderRadius: "100%"
    }
  };

  return (
    <div className="bg-white rounded-[2rem] p-6 shadow-sm border border-gray-100 flex flex-col items-center">
      <h3 className="text-xl font-display font-bold text-gray-800 mb-4 w-full text-left pl-2">Consistency</h3>
      <DayPicker
        mode="single"
        modifiers={modifiers}
        modifiersStyles={modifiersStyles}
        showOutsideDays
        className="p-0 m-0 font-sans"
        classNames={{
          caption: "flex justify-center pt-1 relative items-center mb-4",
          caption_label: "text-sm font-bold text-gray-700",
          nav: "space-x-1 flex items-center",
          nav_button: "h-7 w-7 bg-transparent p-0 opacity-50 hover:opacity-100 transition-opacity",
          nav_button_previous: "absolute left-1",
          nav_button_next: "absolute right-1",
          head_cell: "text-muted-foreground rounded-md w-9 font-normal text-[0.8rem]",
          cell: "h-9 w-9 text-center text-sm p-0 relative [&:has([aria-selected].day-range-end)]:rounded-r-md [&:has([aria-selected].day-outside)]:bg-accent/50 [&:has([aria-selected])]:bg-accent first:[&:has([aria-selected])]:rounded-l-md last:[&:has([aria-selected])]:rounded-r-md focus-within:relative focus-within:z-20",
          day: cn(
            "h-9 w-9 p-0 font-normal aria-selected:opacity-100 hover:bg-gray-100 rounded-full transition-colors"
          ),
          day_today: "bg-accent/20 text-accent-foreground font-bold",
        }}
      />
      
      <div className="flex gap-4 mt-4 text-xs font-medium text-gray-500">
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded-full bg-secondary"></div>
          <span>Perfect</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded-full bg-destructive/30"></div>
          <span>Missed</span>
        </div>
      </div>
    </div>
  );
}
