'use client';

import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { loginUser } from '../services/api';
import LoginForm from '../components/LoginForm';

export default function LoginPage() {
    const router = useRouter();

    const handleLogin = async (username: string, password: string) => {
        try {
            const data = await loginUser(username, password);
            console.log('Login sukses:', data);
            alert('Login berhasil!');
            router.push('/');
        } catch (error) {
            console.error('Error logging in:', error);
            alert('Username atau password salah, atau backend belum nyala.');
        }
    };

    return (
        <main className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
            <div className="max-w-md w-full bg-white p-8 rounded-lg shadow-md border border-gray-100">
                <h1 className="text-2xl font-bold text-center text-gray-800 mb-6">Login ke Aplikasi</h1>

                {/* LoginForm */}
                <LoginForm onLogin={handleLogin} />

                <p className="text-center text-gray-600 text-sm mt-6">
                    Belum punya akun? <Link href="/register" className="text-blue-600 hover:underline">Daftar di sini</Link>
                </p>
            </div>
        </main>
    );
}