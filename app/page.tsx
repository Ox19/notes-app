"use client";
import { useState } from "react";
import { useNotes } from "@/hooks/useNotes";
import Sidebar from "@/components/Sidebar";
import NoteEditor from "@/components/NoteEditor";
import { FileText } from "lucide-react";

export default function Home() {
  const { notes, createNote, updateNote, deleteNote, allTags, loaded } =
    useNotes();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterTag, setFilterTag] = useState<string | null>(null);

  const selectedNote = notes.find((n) => n.id === selectedId) ?? null;

  const handleCreate = () => {
    const note = createNote();
    setSelectedId(note.id);
  };

  const handleDelete = (id: string) => {
    deleteNote(id);
    if (selectedId === id) setSelectedId(null);
  };

  if (!loaded) {
    return (
      <div className="h-screen bg-gray-950 flex items-center justify-center text-gray-600">
        Cargando...
      </div>
    );
  }

  return (
    <main className="h-screen flex overflow-hidden">
      <Sidebar
        notes={notes}
        selectedId={selectedId}
        searchQuery={searchQuery}
        filterTag={filterTag}
        allTags={allTags}
        onSelect={setSelectedId}
        onCreate={handleCreate}
        onDelete={handleDelete}
        onSearchChange={setSearchQuery}
        onFilterTag={setFilterTag}
      />

      <div className="flex-1 overflow-hidden">
        {selectedNote ? (
          <NoteEditor note={selectedNote} onUpdate={updateNote} />
        ) : (
          <div className="h-full flex flex-col items-center justify-center text-gray-600 gap-3">
            <FileText size={48} className="text-gray-800" />
            <p className="text-sm">Selecciona una nota o crea una nueva</p>
          </div>
        )}
      </div>
    </main>
  );
}
