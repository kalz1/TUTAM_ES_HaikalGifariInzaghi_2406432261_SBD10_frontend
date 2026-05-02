import axios from 'axios';
import { Note } from '../types/Note';

const BASE_URL = "http://localhost:5000/api";
const BASE_URL = "https://tutam-es-haikal-gifari-inzaghi-2406-swart.vercel.app//api";

export const registerUser = async (username: string, password: string) => {
    const response = await axios.post(`${BASE_URL}/auth/register`, { username, password });
    return response.data;
};

export const loginUser = async (username: string, password: string) => {
    const response = await axios.post(`${BASE_URL}/auth/login`, { username, password });
    return response.data;
};

const NOTES_URL = `${BASE_URL}/notes`;

export const getNotes = async (): Promise<Note[]> => {
    const response = await axios.get(NOTES_URL);
    return response.data;
};

export const createNote = async (title: string, content: string): Promise<Note> => {
    const response = await axios.post(NOTES_URL, { title, content });
    return response.data;
};

export const deleteNote = async (id: string): Promise<void> => {
    await axios.delete(`${NOTES_URL}/${id}`);
};