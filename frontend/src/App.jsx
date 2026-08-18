import { useState, useRef, useEffect } from 'react';

function App() {
  const [messages, setMessages] = useState([
    {
      sender: 'bot',
      text: 'Welcome to J-Mind. How can I assist you with the company database or general knowledge today?',
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, loading]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userMessage = input.trim();
    setInput('');
    setMessages((prev) => [...prev, { sender: 'user', text: userMessage }]);
    setLoading(true);

    try {
      const response = await fetch('http://localhost:8080/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain' },
        body: userMessage,
      });

      if (!response.ok) throw new Error(`Status: ${response.status}`);

      const botReply = await response.text();
      setMessages((prev) => [...prev, { sender: 'bot', text: botReply }]);
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        { sender: 'bot', text: 'Unable to reach the J-Mind backend. Please ensure the Spring Boot server is running on port 8080.' },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
      <div className="flex flex-col h-screen bg-[#FDFCF8] text-[#4A443D] font-sans selection:bg-[#E3DAC9]">

        {/* Premium Header */}
        <header className="px-8 py-5 bg-[#F5F2EA] border-b border-[#E8E3D9] flex items-center justify-between z-10">
          <div className="flex items-center gap-4">

            {/* Custom Inline Vector Logo (Swap with Nano Banana image later if desired) */}
            <div className="w-11 h-11 bg-[#E3DAC9] rounded-xl flex items-center justify-center shadow-sm border border-[#D5CBB8]">
              <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-7 h-7 text-[#5C5446]">
                <path d="M20 10C15 10 12 13 12 18C12 22 15 24 17 25C17 27 16 29 14 30C19 30 22 28 24 25C26 24 28 22 28 18C28 13 25 10 20 10Z" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                <circle cx="20" cy="17" r="2.5" fill="currentColor" />
              </svg>
            </div>

            <div>
              <h1 className="text-xl font-semibold tracking-wide text-[#3A352F]">J-Mind</h1>
              <p className="text-[11px] text-[#8B8273] tracking-widest uppercase mt-0.5 font-medium">Agentic AI System</p>
            </div>
          </div>

          {/* Portfolio Links (Clickable elements for your profile) */}
          <div className="flex items-center gap-5">
            <a href="#" className="text-[#8B8273] hover:text-[#4A443D] transition-colors" title="GitHub">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.285 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg>
            </a>
            <a href="#" className="text-[#8B8273] hover:text-[#4A443D] transition-colors" title="LinkedIn">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
            </a>
          </div>
        </header>

        {/* Chat Area */}
        <main className="flex-1 overflow-y-auto p-6 space-y-6 max-w-4xl w-full mx-auto">
          {messages.map((msg, index) => (
              <div key={index} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] px-5 py-4 rounded-2xl text-[15px] leading-relaxed ${
                    msg.sender === 'user'
                        ? 'bg-[#E3DAC9] text-[#3A352F] rounded-br-none shadow-sm'
                        : 'bg-white text-[#4A443D] border border-[#E8E3D9] rounded-bl-none shadow-sm'
                }`}
                >
                  <p className="whitespace-pre-wrap">{msg.text}</p>
                </div>
              </div>
          ))}

          {/* Loading Animation */}
          {loading && (
              <div className="flex justify-start">
                <div className="bg-white border border-[#E8E3D9] rounded-2xl rounded-bl-none px-5 py-4 shadow-sm flex gap-2 items-center">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#8C7A6B] animate-bounce"></div>
                  <div className="w-1.5 h-1.5 rounded-full bg-[#8C7A6B] animate-bounce [animation-delay:-0.2s]"></div>
                  <div className="w-1.5 h-1.5 rounded-full bg-[#8C7A6B] animate-bounce [animation-delay:-0.4s]"></div>
                </div>
              </div>
          )}
          <div ref={messagesEndRef} />
        </main>

        {/* Input Box */}
        <footer className="p-6 bg-[#FDFCF8]">
          <form onSubmit={handleSend} className="max-w-4xl mx-auto flex gap-3 relative">
            <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask J-Mind a question..."
                className="flex-1 bg-white border border-[#E8E3D9] rounded-2xl pl-5 pr-14 py-4 text-[#4A443D] placeholder-[#A39A8D] shadow-sm focus:outline-none focus:ring-2 focus:ring-[#D5CBB8] transition-all"
                disabled={loading}
            />
            <button
                type="submit"
                disabled={loading || !input.trim()}
                className="absolute right-3 top-2.5 bottom-2.5 bg-[#8C7A6B] hover:bg-[#786759] disabled:opacity-50 disabled:cursor-not-allowed text-white p-3 rounded-xl transition-all shadow-sm flex items-center justify-center"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className="w-4 h-4" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>
            </button>
          </form>
        </footer>

      </div>
  );
}

export default App;