import { useState, useRef, useEffect } from 'react';
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8080";

export default function ChatPage({ user, onLogout }) {
    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState('');
    const [loading, setLoading] = useState(false);
    const [isSidebarOpen, setIsSidebarOpen] = useState(false); // Mobile sidebar toggle
    const messagesEndRef = useRef(null);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages, loading]);

    const sendMessage = async (e) => {
        e.preventDefault();
        if (!input.trim() || loading) return;
        const userMessage = input.trim();
        setInput('');
        setMessages(prev => [...prev, { id: Date.now(), sender: 'user', text: userMessage }]);
        setLoading(true);

        try {
            const response = await fetch(`${API_URL}/api/chat`, {
                method: 'POST',
                headers: { 'Content-Type': 'text/plain' },
                body: userMessage,
            });
            if (!response.ok) throw new Error();
            const botReply = await response.text();
            setMessages(prev => [...prev, { id: Date.now() + 1, sender: 'bot', text: botReply }]);
        } catch {
            setMessages(prev => [...prev, { id: Date.now() + 1, sender: 'bot', text: '⚠️ Connection error.' }]);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex h-screen bg-[#FDFCF8] text-[#4A443D] font-sans">

            {/* Sidebar (Responsive) */}
            <aside className={`${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0 fixed md:static inset-y-0 left-0 w-64 bg-[#F5F2EA] border-r border-[#E8E3D9] p-4 transition-transform z-20 flex flex-col`}>
                <div className="flex items-center justify-between mb-8">
                    <div className="flex items-center gap-2">
                        <img src="/logo.png" alt="Logo" className="w-6 h-6" />
                        <span className="font-bold text-[#3A352F]">J-Mind</span>
                    </div>
                    <button className="md:hidden" onClick={() => setIsSidebarOpen(false)}>✕</button>
                </div>

                <button onClick={() => setMessages([])} className="w-full py-2 px-4 bg-white border border-[#D5CBB8] rounded-xl shadow-sm hover:bg-[#FAF7F0] text-sm mb-6 flex gap-2 items-center justify-center">
                    <span>+</span> New Chat
                </button>

                <div className="flex-1 overflow-y-auto">
                    <p className="text-xs font-semibold text-[#8B8273] uppercase tracking-wider mb-3">Recent Prompts</p>
                    {/* Mapping over messages to simulate history */}
                    {messages.filter(m => m.sender === 'user').slice(0, 5).map(msg => (
                        <div key={msg.id} className="truncate p-2 text-sm text-[#6B6357] hover:bg-[#EAE4D7] rounded-lg cursor-pointer mb-1">
                            {msg.text}
                        </div>
                    ))}
                </div>
            </aside>

            {/* Main Chat Area */}
            <div className="flex-1 flex flex-col h-screen overflow-hidden w-full relative">

                {/* Header (Profile & Hamburger menu) */}
                <header className="px-4 py-3 flex items-center justify-between bg-transparent z-10 absolute top-0 w-full">
                    <button className="md:hidden p-2 text-[#8C7A6B]" onClick={() => setIsSidebarOpen(true)}>
                        ☰
                    </button>
                    <div className="ml-auto flex items-center gap-3">
                        <span className="text-sm font-medium text-[#6B6357]">{user?.name}</span>
                        <div className="w-8 h-8 rounded-full bg-[#8C7A6B] text-white flex items-center justify-center font-bold uppercase cursor-pointer" onClick={onLogout}>
                            {user?.name?.charAt(0) || 'U'}
                        </div>
                    </div>
                </header>

                {/* Chat Feed */}
                <main className="flex-1 overflow-y-auto pt-16 pb-24 px-4 sm:px-6">
                    {messages.length === 0 ? (
                        <div className="h-full flex flex-col items-center justify-center">
                            <img src="/logo.png" alt="J-Mind" className="w-16 h-16 mb-4 opacity-80" />
                            <h2 className="text-2xl font-semibold text-[#3A352F]">Welcome, {user?.name}</h2>
                        </div>
                    ) : (
                        <div className="max-w-3xl mx-auto space-y-6">
                            {messages.map(msg => (
                                <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                                    <div className={`px-5 py-3 rounded-2xl max-w-[85%] text-[15px] shadow-sm ${msg.sender === 'user' ? 'bg-[#E3DAC9] text-[#3A352F] rounded-br-none' : 'bg-white border border-[#E8E3D9] rounded-bl-none'}`}>
                                        {msg.text}
                                    </div>
                                </div>
                            ))}
                            {loading && <img src="/logo.png" alt="Loading" className="w-6 h-6 animate-pulse opacity-50 ml-1" />}
                            <div ref={messagesEndRef} />
                        </div>
                    )}
                </main>

                {/* Input Footer */}
                <footer className="absolute bottom-0 w-full px-4 pb-6 pt-2 bg-gradient-to-t from-[#FDFCF8] via-[#FDFCF8] to-transparent flex justify-center">
                    <form onSubmit={sendMessage} className="w-full max-w-3xl relative flex shadow-sm rounded-xl border border-[#E8E3D9] bg-white">
                        <input type="text" value={input} onChange={e => setInput(e.target.value)} placeholder="Message J-Mind..." className="flex-1 px-4 py-3.5 outline-none rounded-xl bg-transparent" />
                        <button type="submit" disabled={loading} className="m-1.5 px-4 bg-[#8C7A6B] text-white rounded-lg hover:bg-[#786759] transition-colors">Send</button>
                    </form>
                </footer>
            </div>
        </div>
    );
}