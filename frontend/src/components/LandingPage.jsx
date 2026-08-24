import React from 'react';

export default function LandingPage({ onLogin }) {
    return (
        <div className="relative min-h-screen bg-[#FDFCF8] overflow-hidden flex flex-col items-center justify-center font-sans selection:bg-[#E3DAC9]">

            {/* Background AI Words (Faded) */}
            <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none opacity-5 flex flex-wrap content-start text-3xl font-bold text-[#8C7A6B] leading-loose break-words p-4 select-none">
                {Array(50).fill("AGENTIC • LLM • RAG • NEURAL • GENERATIVE • MACHINE LEARNING • DATA • ALGORITHM • ").join(" ")}
            </div>

            <div className="z-10 w-full max-w-5xl px-6 flex flex-col md:flex-row items-center justify-between gap-12">

                {/* Left Side: Brand & Login */}
                <div className="flex-1 text-center md:text-left flex flex-col items-center md:items-start">
                    <img src="/logo.png" alt="J-Mind Logo" className="w-24 h-24 mb-6 drop-shadow-md" />
                    <h1 className="text-4xl md:text-5xl font-bold text-[#3A352F] tracking-tight mb-4">
                        Meet J-Mind
                    </h1>
                    <p className="text-lg text-[#6B6357] mb-8 max-w-md leading-relaxed">
                        Your intelligent, agentic workspace. Ask complex questions, query databases, and generate ideas seamlessly.
                    </p>

                    <div className="flex gap-4 w-full justify-center md:justify-start">
                        <button
                            onClick={onLogin}
                            className="px-8 py-3 bg-[#8C7A6B] hover:bg-[#786759] text-white font-medium rounded-xl shadow-md transition-all duration-300 hover:-translate-y-1"
                        >
                            Log in
                        </button>
                        <button
                            onClick={onLogin}
                            className="px-8 py-3 bg-white border border-[#D5CBB8] hover:bg-[#F5F2EA] text-[#4A443D] font-medium rounded-xl shadow-sm transition-all duration-300 hover:-translate-y-1"
                        >
                            Sign up
                        </button>
                    </div>
                </div>

                {/* Right Side: Sample Mock Chats */}
                <div className="flex-1 w-full max-w-md flex flex-col gap-4">
                    <div className="bg-white border border-[#E8E3D9] p-5 rounded-2xl shadow-sm transform rotate-1 hover:rotate-0 transition-transform duration-300">
                        <p className="text-xs text-[#8B8273] font-bold uppercase mb-2">You</p>
                        <p className="text-sm text-[#4A443D]">Explain quantum computing in simple terms.</p>
                    </div>
                    <div className="bg-[#E3DAC9] border border-[#D5CBB8] p-5 rounded-2xl shadow-sm transform -rotate-1 hover:rotate-0 transition-transform duration-300 ml-6">
                        <p className="text-xs text-[#8B8273] font-bold uppercase mb-2 flex items-center gap-2">
                            <img src="/logo.png" alt="Icon" className="w-4 h-4" /> J-Mind
                        </p>
                        <p className="text-sm text-[#3A352F]">Imagine a coin spinning in the air. Instead of being just heads or tails, it's both at the same time until it lands...</p>
                    </div>
                    <div className="bg-white border border-[#E8E3D9] p-5 rounded-2xl shadow-sm transform rotate-1 hover:rotate-0 transition-transform duration-300">
                        <p className="text-xs text-[#8B8273] font-bold uppercase mb-2">You</p>
                        <p className="text-sm text-[#4A443D]">Write a Python script to sort an array.</p>
                    </div>
                </div>

            </div>
        </div>
    );
}