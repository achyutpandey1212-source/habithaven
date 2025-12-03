import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, X, StickyNote, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import pencilChar from "@assets/generated_images/a_cute_kawaii_pencil_character.png";

interface Note {
  id: string;
  content: string;
  color: string;
  rotation: number;
}

const COLORS = [
  "bg-yellow-100",
  "bg-pink-100",
  "bg-blue-100",
  "bg-green-100",
  "bg-purple-100",
];

export function StickyNotes() {
  const [isOpen, setIsOpen] = useState(false);
  const [notes, setNotes] = useState<Note[]>([
    { id: "1", content: "Drink more water! 💧", color: "bg-blue-100", rotation: -2 },
    { id: "2", content: "Call mom later ❤️", color: "bg-pink-100", rotation: 1 },
  ]);

  const addNote = () => {
    const newNote: Note = {
      id: Date.now().toString(),
      content: "",
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      rotation: Math.random() * 6 - 3,
    };
    setNotes([newNote, ...notes]);
  };

  const updateNote = (id: string, content: string) => {
    setNotes(notes.map((n) => (n.id === id ? { ...n, content } : n)));
  };

  const deleteNote = (id: string) => {
    setNotes(notes.filter((n) => n.id !== id));
  };

  return (
    <>
      {/* Floating Action Button */}
      <div className="fixed bottom-6 right-6 z-50">
        <div className="relative">
          <Button
            onClick={() => setIsOpen(!isOpen)}
            className="h-14 w-14 rounded-full shadow-lg bg-primary hover:bg-primary/90 text-primary-foreground kawaii-btn"
            data-testid="button-sticky-notes"
          >
            <StickyNote className="h-6 w-6" />
            {notes.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-accent text-white text-xs font-bold h-6 w-6 flex items-center justify-center rounded-full shadow-sm border-2 border-white">
                {notes.length}
              </span>
            )}
          </Button>
        </div>
      </div>

      {/* Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 flex items-end justify-end p-6 sm:p-12 pointer-events-none"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="bg-white/90 backdrop-blur-md w-full max-w-md h-[600px] rounded-3xl shadow-2xl border-4 border-white pointer-events-auto flex flex-col overflow-hidden relative"
            >
              {/* Header */}
              <div className="p-4 bg-secondary/30 flex items-center justify-between border-b border-secondary/20">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm overflow-hidden">
                    <img src={pencilChar} alt="Pencil" className="w-8 h-8 object-contain" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-lg text-foreground">Sticky Notes</h3>
                    <p className="text-xs text-muted-foreground">Don't forget!</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button
                    size="icon"
                    variant="ghost"
                    onClick={addNote}
                    className="rounded-full hover:bg-white/50 text-foreground"
                    data-testid="button-add-note"
                  >
                    <Plus className="h-5 w-5" />
                  </Button>
                  <Button
                    size="icon"
                    variant="ghost"
                    onClick={() => setIsOpen(false)}
                    className="rounded-full hover:bg-white/50 text-foreground"
                    data-testid="button-close-notes"
                  >
                    <X className="h-5 w-5" />
                  </Button>
                </div>
              </div>

              {/* Notes Grid */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-[#fdfbf7]">
                {notes.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-muted-foreground opacity-60">
                    <StickyNote className="h-12 w-12 mb-2" />
                    <p>No notes yet!</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 gap-4">
                    {notes.map((note) => (
                      <motion.div
                        key={note.id}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        layout
                        style={{ rotate: `${note.rotation}deg` }}
                        className={`${note.color} p-4 rounded-sm shadow-md relative group transition-all hover:scale-[1.02] hover:z-10 hover:shadow-lg`}
                      >
                        <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-24 h-4 bg-white/40 backdrop-blur-[1px] rotate-1"></div>
                        <Textarea
                          value={note.content}
                          onChange={(e) => updateNote(note.id, e.target.value)}
                          placeholder="Write something..."
                          className="bg-transparent border-none shadow-none resize-none focus-visible:ring-0 p-0 text-foreground font-handwriting text-lg min-h-[100px]"
                        />
                        <button
                          onClick={() => deleteNote(note.id)}
                          className="absolute bottom-2 right-2 p-2 text-black/20 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
                          data-testid={`button-delete-note-${note.id}`}
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </motion.div>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
