'use client';

import React, { useState, useEffect } from "react";
import { Note } from "./types/Note";
import { createNote, deleteNote, getNotes } from "./services/api";
import NoteList from "./components/NoteList";
import NoteForm from "./components/NoteForm";

export default function Home() {
  const [notes, setNotes] = useState<Note[]>([]);

  useEffect(() => {
    fetchNotes();
  }, []);

  const fetchNotes = async () => {
    try {
      const data = await getNotes();
      setNotes(data);
    } catch (error) {
      console.error('Errpr fetching notes:', error);
      setNotes([
        { _id: '1', title: 'Tutam', content: 'selesai' },
        { _id: '2', title: 'Belajar next.js', content: 'selesai' },
      ]);
    }
  };

  const handleAddNote = async (title: string, content: string) => {
    try {
      const data = await createNote(title, content);
      setNotes([...notes, data]);
    } catch (error) {
      console.error('Error adding note:', error);
      alert('Gagal menambah note. Pastikan backend sudah berjalan di port 5000.');
    }
  };

  const handleDeleteNote = async (id: string) => {
    try {
      await deleteNote(id);
      setNotes(notes.filter(note => note._id !== id));
    } catch (error) {
      console.error('Error deleting note:', error);
      alert('Gagal menghapus note.');
    }
  };

  return (
    <main className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-8">
          My Notes App
        </h1>
        <NoteForm onAddNote={handleAddNote} />
        <h2 className="text-xl font-semibold text-gray-700 mb-4">

          Daftar Catatan
        </h2>
        <NoteList notes={notes} onDelete={handleDeleteNote} />

      </div>
    </main>
  );
}