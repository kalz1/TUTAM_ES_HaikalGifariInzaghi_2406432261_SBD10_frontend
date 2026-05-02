'use client';

import React, { useState } from "react";

interface NoteFormProps {
    onAddNote: (title: string, content: string) => Promise<void>;
}

const NoteForm: React.FC<NoteFormProps> = ({ onAddNote }) => {
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        if (!title || !content) return;

        await onAddNote(title, content);
        setTitle('');
        setContent('');
    };

    return (
        <form onSubmit={handleSubmit} className="flex flex-col gap-4 mb-8 bg-white p-6 rounded-lg sadow-sm border norder-gray-100">
            <input
                type="text"
                placeholder="Title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                required
            />
            <textarea
                placeholder="Content"
                value={content}
                onChange={(e) => setContent(e.target.value)}
                className="border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                rows={4}
                required
            />
            <button
                type="submit"
                className="bg-blue-500 text-white py-2 rounded-md hover:bg-blue-600 transition"
            >
                Add Note
            </button>

        </form>
    );
};

export default NoteForm;