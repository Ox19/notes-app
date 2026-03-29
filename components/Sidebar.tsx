"use client";
import { Note } from "@/lib/types";
import { format, isPast, parseISO } from "date-fns";
import { es } from "date-fns/locale";
import { Plus, Search, Tag, Clock, FileText, Trash2 } from "lucide-react";

interface SidebarProps {
  notes: Note[];
  selectedId: string | null;
  searchQuery: string;
  filterTag: string | null;
  allTags: string[];
  onSelect: (id: string) => void;
  onCreate: () => void;
  onDelete: (id: string) => void;
  onSearchChange: (q: string) => void;
  onFilterTag: (tag: string | null) => void;
}

export default function Sidebar({
  notes,
  selectedId,
  searchQuery,
  filterTag,
  allTags,
  onSelect,
  onCreate,
  onDelete,
  onSearchChange,
  onFilterTag,
}: SidebarProps) {
  const filtered = notes.filter((n) => {
    const q = searchQuery.toLowerCase();
    const matchesQuery =
      !q ||
      n.title.toLowerCase().includes(q) ||
      n.content.toLowerCase().includes(q) ||
      n.tags.some((t) => t.toLowerCase().includes(q));
    const matchesTag = !filterTag || n.tags.includes(filterTag);
    return matchesQuery && matchesTag;
  });

  return (
    <aside className="w-72 bg-gray-900 flex flex-col h-full border-r border-gray-700">
      {/* Header */}
      <div className="p-4 border-b border-gray-700 flex items-center justify-between">
        <h1 className="text-white font-bold text-lg flex items-center gap-2">
          <FileText size={20} className="text-indigo-400" />
          Notas
        </h1>
        <button
          onClick={onCreate}
          className="bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg p-1.5 transition-colors"
          title="Nueva nota"
        >
          <Plus size={18} />
        </button>
      </div>

      {/* Search */}
      <div className="p-3 border-b border-gray-700">
        <div className="flex items-center gap-2 bg-gray-800 rounded-lg px-3 py-2">
          <Search size={15} className="text-gray-400 shrink-0" />
          <input
            type="text"
            placeholder="Buscar notas..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="bg-transparent text-sm text-gray-200 placeholder-gray-500 outline-none w-full"
          />
        </div>
      </div>

      {/* Tags filter */}
      {allTags.length > 0 && (
        <div className="p-3 border-b border-gray-700">
          <p className="text-xs text-gray-500 mb-2 flex items-center gap-1">
            <Tag size={12} /> Etiquetas
          </p>
          <div className="flex flex-wrap gap-1">
            <button
              onClick={() => onFilterTag(null)}
              className={`text-xs px-2 py-0.5 rounded-full transition-colors ${
                !filterTag
                  ? "bg-indigo-600 text-white"
                  : "bg-gray-700 text-gray-300 hover:bg-gray-600"
              }`}
            >
              Todas
            </button>
            {allTags.map((tag) => (
              <button
                key={tag}
                onClick={() => onFilterTag(tag === filterTag ? null : tag)}
                className={`text-xs px-2 py-0.5 rounded-full transition-colors ${
                  filterTag === tag
                    ? "bg-indigo-600 text-white"
                    : "bg-gray-700 text-gray-300 hover:bg-gray-600"
                }`}
              >
                #{tag}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Note list */}
      <div className="flex-1 overflow-y-auto">
        {filtered.length === 0 ? (
          <div className="p-4 text-center text-gray-500 text-sm">
            {searchQuery || filterTag ? "Sin resultados" : "No hay notas aún"}
          </div>
        ) : (
          filtered.map((note) => {
            const isOverdue =
              note.scheduledAt && isPast(parseISO(note.scheduledAt));
            return (
              <div
                key={note.id}
                onClick={() => onSelect(note.id)}
                className={`group relative p-3 cursor-pointer border-b border-gray-800 transition-colors ${
                  selectedId === note.id
                    ? "bg-gray-700"
                    : "hover:bg-gray-800"
                }`}
              >
                <div className="flex items-start justify-between gap-1">
                  <p className="text-sm font-medium text-gray-200 truncate flex-1">
                    {note.title || "Sin título"}
                  </p>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onDelete(note.id);
                    }}
                    className="opacity-0 group-hover:opacity-100 text-gray-500 hover:text-red-400 transition-all shrink-0"
                    title="Eliminar"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
                <p className="text-xs text-gray-500 mt-0.5 line-clamp-1">
                  {note.content || "Vacía"}
                </p>
                <div className="flex items-center gap-2 mt-1.5 flex-wrap">
                  {note.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs bg-gray-700 text-indigo-300 px-1.5 py-0.5 rounded"
                    >
                      #{tag}
                    </span>
                  ))}
                  {note.scheduledAt && (
                    <span
                      className={`text-xs flex items-center gap-0.5 ${
                        isOverdue ? "text-red-400" : "text-yellow-400"
                      }`}
                    >
                      <Clock size={10} />
                      {format(parseISO(note.scheduledAt), "dd MMM HH:mm", {
                        locale: es,
                      })}
                    </span>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>

      <div className="p-3 border-t border-gray-700 text-xs text-gray-600 text-center">
        {notes.length} nota{notes.length !== 1 ? "s" : ""}
      </div>
    </aside>
  );
}
