"use client";
import { useState, useCallback } from "react";
import { Note } from "@/lib/types";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { format } from "date-fns";
import { es } from "date-fns/locale";
import { Eye, Edit3, X, Plus, Clock } from "lucide-react";

interface NoteEditorProps {
  note: Note;
  onUpdate: (id: string, changes: Partial<Note>) => void;
}

export default function NoteEditor({ note, onUpdate }: NoteEditorProps) {
  const [preview, setPreview] = useState(false);
  const [tagInput, setTagInput] = useState("");

  const handleChange = useCallback(
    (field: keyof Note, value: string) => {
      onUpdate(note.id, { [field]: value });
    },
    [note.id, onUpdate]
  );

  const addTag = () => {
    const tag = tagInput.trim().toLowerCase().replace(/\s+/g, "-");
    if (tag && !note.tags.includes(tag)) {
      onUpdate(note.id, { tags: [...note.tags, tag] });
    }
    setTagInput("");
  };

  const removeTag = (tag: string) => {
    onUpdate(note.id, { tags: note.tags.filter((t) => t !== tag) });
  };

  return (
    <div className="flex flex-col h-full bg-gray-950">
      {/* Toolbar */}
      <div className="flex items-center justify-between px-6 py-3 border-b border-gray-800 bg-gray-900">
        <div className="text-xs text-gray-500">
          Editado{" "}
          {format(new Date(note.updatedAt), "d MMM yyyy, HH:mm", {
            locale: es,
          })}
        </div>
        <button
          onClick={() => setPreview(!preview)}
          className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg transition-colors bg-gray-700 text-gray-300 hover:bg-gray-600"
        >
          {preview ? <Edit3 size={14} /> : <Eye size={14} />}
          {preview ? "Editar" : "Vista previa"}
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-4">
        {/* Title */}
        <input
          type="text"
          value={note.title}
          onChange={(e) => handleChange("title", e.target.value)}
          className="bg-transparent text-2xl font-bold text-white outline-none placeholder-gray-600 w-full"
          placeholder="Título de la nota"
        />

        {/* Tags */}
        <div className="flex flex-wrap items-center gap-2">
          {note.tags.map((tag) => (
            <span
              key={tag}
              className="flex items-center gap-1 text-xs bg-indigo-900/60 text-indigo-300 px-2 py-1 rounded-full"
            >
              #{tag}
              <button onClick={() => removeTag(tag)} className="hover:text-white">
                <X size={11} />
              </button>
            </span>
          ))}
          <div className="flex items-center gap-1">
            <input
              type="text"
              value={tagInput}
              onChange={(e) => setTagInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === ",") {
                  e.preventDefault();
                  addTag();
                }
              }}
              placeholder="+ etiqueta"
              className="bg-transparent text-xs text-gray-400 placeholder-gray-600 outline-none w-24"
            />
            {tagInput && (
              <button
                onClick={addTag}
                className="text-indigo-400 hover:text-indigo-300"
              >
                <Plus size={14} />
              </button>
            )}
          </div>
        </div>

        {/* Scheduled date */}
        <div className="flex items-center gap-2">
          <Clock size={14} className="text-gray-500" />
          <label className="text-xs text-gray-500">Programar para:</label>
          <input
            type="datetime-local"
            value={
              note.scheduledAt
                ? note.scheduledAt.slice(0, 16)
                : ""
            }
            onChange={(e) =>
              onUpdate(note.id, {
                scheduledAt: e.target.value
                  ? new Date(e.target.value).toISOString()
                  : undefined,
              })
            }
            className="bg-gray-800 text-xs text-gray-300 rounded px-2 py-1 outline-none border border-gray-700 focus:border-indigo-500 [color-scheme:dark]"
          />
          {note.scheduledAt && (
            <button
              onClick={() => onUpdate(note.id, { scheduledAt: undefined })}
              className="text-gray-600 hover:text-red-400"
            >
              <X size={12} />
            </button>
          )}
        </div>

        {/* Divider */}
        <div className="border-t border-gray-800" />

        {/* Content */}
        {preview ? (
          <div className="prose prose-invert prose-sm max-w-none text-gray-300">
            {note.content ? (
              <ReactMarkdown remarkPlugins={[remarkGfm]}>
                {note.content}
              </ReactMarkdown>
            ) : (
              <p className="text-gray-600 italic">Sin contenido</p>
            )}
          </div>
        ) : (
          <textarea
            value={note.content}
            onChange={(e) => handleChange("content", e.target.value)}
            className="flex-1 bg-transparent text-gray-300 text-sm outline-none resize-none placeholder-gray-700 leading-relaxed min-h-[300px]"
            placeholder="Escribe en Markdown... (## título, **negrita**, - lista, etc.)"
          />
        )}
      </div>
    </div>
  );
}
