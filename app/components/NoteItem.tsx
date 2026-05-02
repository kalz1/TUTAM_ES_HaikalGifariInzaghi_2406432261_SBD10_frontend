'use client';

import React from 'react';
import { Note } from '../types/Note';

interface NoteItemProps {
    note: Note;
    onDelete: (id: string) => void;
}

const NoteItem: React.FC<NoteItemProps> = ({ note, onDelete }) => {
    return (
        <div className="border border-gray-200 bg-white p-5 rounded-lg shadow-sm flex flex-col justify-between hover:shadow-md transition duration-200">
            <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">{note.title}</h3>
                <p className="text-gray-600 mb-4 whitespace-pre-wrap">{note.content}</p>
            </div>
            <button
                onClick={() => onDelete(note._id)}
                className="self-end bg-red-500 text-white py-1.5 px-4 rounded text-sm hover:bg-red-600 transition duration-200"
            >
                Hapus
            </button>
        </div>
    );
};

export default NoteItem;
