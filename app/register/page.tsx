'use client';

import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { registerUser } from '../services/api';
import RegisterForm from '../components/RegisterForm';

export default function RegisterPage() {
    const router = useRouter();

    const handleRegister = async (username: string, password: string) => {
        try {
            await registerUser(username, password);
            alert('Registrasi berhasil! Silakan login.');
            router.push('/login');
        } catch (error) {
            console.error('Error registering:', error);
            alert('Gagal registrasi. Pastikan backend sudah siap.');
        }
    };

    return (
        <main className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
            <div className="max-w-md w-full bg-white p-8 rounded-lg shadow-md border border-gray-100">
                <h1 className="text-2xl font-bold text-center text-gray-800 mb-6">Daftar Akun Baru</h1>

                {/* RegisterForm */}
                <RegisterForm onRegister={handleRegister} />

                <p className="text-center text-gray-600 text-sm mt-6">
                    Sudah punya akun? <Link href="/login" className="text-blue-600 hover:underline">Login di sini</Link>
                </p>
            </div>
        </main>
    );
}