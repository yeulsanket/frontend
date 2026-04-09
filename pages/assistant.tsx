import React, { useState } from 'react';
import axios from 'axios';
import { Bot, Send } from 'lucide-react';
import '../styles/globals.css'; // Just in case it's needed this way, or we can assume it's imported in _app.tsx

export default function Assistant() {
    const [query, setQuery] = useState('');
    const [response, setResponse] = useState('');
    const [loading, setLoading] = useState(false);

    const handleAsk = async () => {
        if (!query) return;
        setLoading(true);
        try {
            const res = await axios.post('http://localhost:5000/api/ai/assistant', {
                query,
                courseId: null // We could pass a selected course ID here
            });
            setResponse(res.data.answer);
        } catch (error) {
            console.error(error);
            setResponse('Error reaching AI assistant.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-900 text-gray-100 p-8 flex flex-col items-center font-sans">
            <div className="w-full max-w-3xl">
                <div className="flex items-center space-x-3 mb-8">
                    <Bot className="w-10 h-10 text-blue-400" />
                    <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-indigo-500">
                        AI Learning Assistant
                    </h1>
                </div>

                <div className="bg-gray-800 rounded-2xl shadow-xl overflow-hidden border border-gray-700">
                    <div className="p-6">
                        <div className="mb-4 text-gray-400">
                            Ask me anything about your course materials, complex concepts, or request a quiz!
                        </div>
                        <div className="flex space-x-4">
                            <input 
                                type="text"
                                className="flex-1 bg-gray-900 border border-gray-700 rounded-xl px-4 py-3 text-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                                placeholder="e.g. Can you explain React Hooks?"
                                value={query}
                                onChange={(e) => setQuery(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && handleAsk()}
                            />
                            <button 
                                onClick={handleAsk}
                                disabled={loading}
                                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-medium transition-colors flex items-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                <span>{loading ? 'Thinking...' : 'Ask'}</span>
                                {!loading && <Send className="w-5 h-5" />}
                            </button>
                        </div>
                    </div>

                    {response && (
                        <div className="bg-gray-750 p-6 border-t border-gray-700">
                            <h2 className="text-sm uppercase tracking-wider text-blue-400 font-semibold mb-3">AI Response</h2>
                            <div className="text-gray-300 leading-relaxed whitespace-pre-wrap">
                                {response}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
