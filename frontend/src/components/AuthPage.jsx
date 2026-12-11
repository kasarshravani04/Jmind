import { useState } from 'react';
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8080";

export default function AuthPage({ onAuthSuccess, onBack }) {
    const [isLogin, setIsLogin] = useState(true);
    const [formData, setFormData] = useState({ name: '', email: '', password: '' });
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        const endpoint = isLogin ? '/api/auth/login' : '/api/auth/signup';

        try {
            const res = await fetch(`${API_URL}${endpoint}`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });

            if (!res.ok) throw new Error(await res.text());
            const userData = await res.json();
            onAuthSuccess(userData); // Pass user data to App.jsx
        } catch (err) {
            setError(err.message);
        }
    };

    return (
        <div className="min-h-screen bg-[#FDFCF8] flex flex-col items-center justify-center p-4 font-sans text-[#4A443D]">
            <button onClick={onBack} className="absolute top-6 left-6 text-[#8B8273] hover:text-[#3A352F]">
                &larr; Back home
            </button>
            <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-sm border border-[#E8E3D9]">
                <div className="flex flex-col items-center mb-6">
                    <img src="/logo.png" alt="J-Mind" className="w-12 h-12 mb-4" />
                    <h2 className="text-2xl font-bold">{isLogin ? 'Welcome back' : 'Create an account'}</h2>
                </div>

                {error && <div className="mb-4 p-3 bg-red-50 text-red-600 rounded-lg text-sm">{error}</div>}

                <form onSubmit={handleSubmit} className="space-y-4">
                    {!isLogin && (
                        <input type="text" placeholder="Full Name" required
                               className="w-full p-3 border border-[#E8E3D9] rounded-xl focus:ring-1 focus:ring-[#8C7A6B] outline-none"
                               onChange={e => setFormData({...formData, name: e.target.value})} />
                    )}
                    <input type="email" placeholder="Email Address" required
                           className="w-full p-3 border border-[#E8E3D9] rounded-xl focus:ring-1 focus:ring-[#8C7A6B] outline-none"
                           onChange={e => setFormData({...formData, email: e.target.value})} />
                    <input type="password" placeholder="Password" required
                           className="w-full p-3 border border-[#E8E3D9] rounded-xl focus:ring-1 focus:ring-[#8C7A6B] outline-none"
                           onChange={e => setFormData({...formData, password: e.target.value})} />

                    <button type="submit" className="w-full py-3 bg-[#8C7A6B] hover:bg-[#786759] text-white rounded-xl transition-all">
                        {isLogin ? 'Log in' : 'Sign up'}
                    </button>
                </form>

                <p className="mt-6 text-center text-sm text-[#8B8273]">
                    {isLogin ? "Don't have an account? " : "Already have an account? "}
                    <button onClick={() => setIsLogin(!isLogin)} className="font-semibold text-[#8C7A6B] hover:underline">
                        {isLogin ? 'Sign up' : 'Log in'}
                    </button>
                </p>
            </div>
        </div>
    );
}