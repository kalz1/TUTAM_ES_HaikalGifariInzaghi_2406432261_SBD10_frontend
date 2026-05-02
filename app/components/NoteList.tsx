'use client';

import React from 'react';
import { Note } from '../types/Note';
import NoteItem from './NoteItem';

interface NoteListProps {
    notes: Note[];
    onDelete: (id: string) => void;
}

const NoteList: React.FC<NoteListProps> = ({ notes, onDelete }) => {
    if (notes.length === 0) {
        return (
            <div className="text-center text-gray-500 py-10 bg-gray-50 rounded-lg border border-dashed border-gray-300">
                Belum ada note. Silakan tambahkan note baru!
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {notes.map((note) => (
                <NoteItem key={note._id} note={note} onDelete={onDelete} />
            ))}
        </div>
    );
};

export default NoteList;