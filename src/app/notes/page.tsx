"use client";

import { useState } from "react";
import { Plus, Search, Filter, MoreVertical, Calendar, Clock } from "lucide-react";

type Note = {
    id: string;
    title: string;
    content: string;
    date: string;
    color: string;
};

const INITIAL_NOTES: Note[] = [
    {
        id: "1",
        title: "Project Meeting Notes",
        content: "Discussed the timeline for the new dashboard features. Need to finalize the color palette and sidebar responsiveness by Wednesday.",
        date: "Oct 24, 2025",
        color: "bg-yellow-100",
    },
    {
        id: "2",
        title: "Design Ideas",
        content: "Maybe we can use a glassmorphism effect for the modal backgrounds? Also, check out the new icons from Material Symbols.",
        date: "Oct 25, 2025",
        color: "bg-blue-100",
    },
    {
        id: "3",
        title: "To-Do List",
        content: "- Fix sidebar bug\n- Update trainee list\n- Deploy to staging\n- Call mom",
        date: "Oct 26, 2025",
        color: "bg-green-100",
    },
    {
        id: "4",
        title: "Client Feedback",
        content: "They love the new dark mode! However, the contrast on the secondary buttons needs adjustment.",
        date: "Oct 27, 2025",
        color: "bg-purple-100",
    },
];

const COLORS = ["bg-yellow-100", "bg-blue-100", "bg-green-100", "bg-purple-100", "bg-red-100", "bg-orange-100"];

export default function NotesPage() {
    const [notes, setNotes] = useState<Note[]>(INITIAL_NOTES);

    const handleCreateNote = () => {
        const newNote: Note = {
            id: Date.now().toString(),
            title: "New Note",
            content: "This is a new note. Click to edit...",
            date: new Date().toLocaleDateString("en-US", { month: 'short', day: 'numeric', year: 'numeric' }),
            color: COLORS[Math.floor(Math.random() * COLORS.length)],
        };
        setNotes([newNote, ...notes]);
    };

    return (
        <div className="p-8 max-w-7xl mx-auto">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                <div>
                    <h1 className="text-2xl font-bold text-gray-800">Notes</h1>
                    <p className="text-gray-500 text-sm mt-1">Capture your thoughts and ideas</p>
                </div>

                <div className="flex items-center gap-3">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Search notes..."
                            className="pl-10 pr-4 py-2 bg-white border border-gray-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all w-64"
                        />
                    </div>
                    <button
                        onClick={handleCreateNote}
                        className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl text-sm font-medium flex items-center gap-2 transition-all shadow-lg shadow-blue-600/20 active:scale-95"
                    >
                        <Plus className="w-4 h-4" />
                        Create Note
                    </button>
                </div>
            </div>

            {/* Notes Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {notes.map((note) => (
                    <div
                        key={note.id}
                        className={`group relative p-6 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 border border-transparent hover:border-gray-100 ${note.color} bg-opacity-50`}
                    >
                        <div className="flex justify-between items-start mb-4">
                            <h3 className="font-semibold text-gray-800 line-clamp-1">{note.title}</h3>
                            <button className="text-gray-400 hover:text-gray-600 opacity-0 group-hover:opacity-100 transition-opacity">
                                <MoreVertical className="w-4 h-4" />
                            </button>
                        </div>

                        <p className="text-gray-600 text-sm mb-6 line-clamp-4 leading-relaxed min-h-[5rem]">
                            {note.content}
                        </p>

                        <div className="flex items-center justify-between pt-4 border-t border-gray-900/5">
                            <div className="flex items-center gap-2 text-xs text-gray-500">
                                <Calendar className="w-3 h-3" />
                                <span>{note.date}</span>
                            </div>
                        </div>
                    </div>
                ))}

                {/* Empty State Helper (Hidden if notes exist) */}
                {notes.length === 0 && (
                    <div className="col-span-full py-20 text-center">
                        <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                            <Plus className="w-8 h-8 text-gray-400" />
                        </div>
                        <h3 className="text-lg font-medium text-gray-900">No notes yet</h3>
                        <p className="text-gray-500 mt-1">Click the button above to create your first note.</p>
                    </div>
                )}
            </div>
        </div>
    );
}
