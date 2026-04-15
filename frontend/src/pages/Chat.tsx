import React, { useState } from 'react';
import { Navbar } from '../components/layout/Navbar';

export const Chat = () => {
    const [messages, setMessages] = useState([{ role: 'ai', text: 'Namaste! I am NayaayAI. How can I help you today?' }]);
    const [input, setInput] = useState('');

    const handleSend = () => {
        if(!input) return;
        setMessages([...messages, { role: 'user', text: input }, { role: 'ai', text: 'Analyzing precedents...' }]);
        setInput('');
    };

    return (
        <div className="min-h-screen bg-background text-white">
            <Navbar />
            <div className="max-w-4xl mx-auto p-4 flex flex-col h-[calc(100vh-80px)]">
                <div className="flex justify-end mb-4">
                    <select className="bg-glass border border-white/10 rounded px-3 py-1 bg-[rgba(255,255,255,0.05)] outline-none">
                        <option value="en">English</option>
                        <option value="hi">Hindi</option>
                    </select>
                </div>
                <div className="flex-1 overflow-y-auto space-y-4 mb-4 pr-2">
                    {messages.map((m, i) => (
                        <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                            <div className={`p-4 rounded-xl max-w-[80%] ${m.role === 'user' ? 'bg-primary/20 border border-primary/30' : 'bg-glass border border-white/10'}`}>
                                {m.text}
                            </div>
                        </div>
                    ))}
                </div>
                <div className="flex items-center space-x-2 bg-glass border border-white/10 p-2 rounded-full">
                    <button className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10">🎤</button>
                    <input 
                        value={input} onChange={e=>setInput(e.target.value)} 
                        onKeyDown={e=>e.key==='Enter' && handleSend()}
                        className="flex-1 bg-transparent border-none outline-none px-2"
                        placeholder="Type a message..."
                    />
                    <button onClick={handleSend} className="bg-primary px-6 py-2 rounded-full font-bold">Send</button>
                </div>
            </div>
        </div>
    );
};
