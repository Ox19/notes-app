"use client";
import { useState, useEffect, useCallback } from "react";
import { Note } from "@/lib/types";
import { loadNotes, saveNotes } from "@/lib/storage";

function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).slice(2);
}

export function useNotes() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setNotes(loadNotes());
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (loaded) saveNotes(notes);
  }, [notes, loaded]);

  const createNote = useCallback((): Note => {
    const now = new Date().toISOString();
    const note: Note = {
      id: generateId(),
      title: "Nueva nota",
      content: "",
      tags: [],
      createdAt: now,
      updatedAt: now,
    };
    setNotes((prev) => [note, ...prev]);
    return note;
  }, []);

  const updateNote = useCallback((id: string, changes: Partial<Omit<Note, "id" | "createdAt">>) => {
    setNotes((prev) =>
      prev.map((n) =>
        n.id === id ? { ...n, ...changes, updatedAt: new Date().toISOString() } : n
      )
    );
  }, []);

  const deleteNote = useCallback((id: string) => {
    setNotes((prev) => prev.filter((n) => n.id !== id));
  }, []);

  const allTags = Array.from(new Set(notes.flatMap((n) => n.tags))).sort();

  return { notes, createNote, updateNote, deleteNote, allTags, loaded };
}
