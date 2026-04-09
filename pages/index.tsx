import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Compass, Book, Target, ChevronRight } from 'lucide-react';
import Link from 'next/link';
import '../styles/globals.css';

export default function Dashboard() {
    const [learningPath, setLearningPath] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchPath = async () => {
            try {
                // mock UserID for now
                const res = await axios.post('http://localhost:5000/api/ai/adaptive-path', {
                    userId: 'mock_user_123'
                });
                setLearningPath(res.data.learningPath);
            } catch (error) {
                console.error(error);
                setLearningPath('Could not load personalized learning path. Please try again later.');
            } finally {
                setLoading(false);
            }
        };

        fetchPath();
    }, []);

    return (
        <div className="min-h-screen bg-gray-900 text-gray-100 p-8 font-sans">
            <div className="max-w-5xl mx-auto">
                <header className="mb-12">
                    <h1 className="text-4xl font-extrabold text-white mb-2 tracking-tight">Welcome back, Student!</h1>
                    <p className="text-gray-400 text-lg">Here is your AI-curated adaptive learning dashboard.</p>
                </header>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                    <Link href="/lesson" className="group block">
                        <div className="bg-gray-800 rounded-2xl p-6 border border-gray-700 hover:border-yellow-500/50 transition-all hover:shadow-[0_0_20px_rgba(234,179,8,0.15)] cursor-pointer h-full flex flex-col">
                            <div className="bg-yellow-500/10 w-12 h-12 rounded-xl flex items-center justify-center mb-4">
                                <Target className="w-6 h-6 text-yellow-500" />
                            </div>
                            <h2 className="text-xl font-bold mb-2 group-hover:text-yellow-400 transition-colors">Misconception Detector</h2>
                            <p className="text-gray-400 text-sm flex-1">Practice answering questions and let our AI analyze your underlying conceptual misunderstandings.</p>
                            <div className="mt-4 flex items-center text-yellow-500 text-sm font-semibold">
                                Try it out <ChevronRight className="w-4 h-4 ml-1" />
                            </div>
                        </div>
                    </Link>

                    <Link href="/assistant" className="group block">
                        <div className="bg-gray-800 rounded-2xl p-6 border border-gray-700 hover:border-blue-500/50 transition-all hover:shadow-[0_0_20px_rgba(59,130,246,0.15)] cursor-pointer h-full flex flex-col">
                            <div className="bg-blue-500/10 w-12 h-12 rounded-xl flex items-center justify-center mb-4">
                                <Book className="w-6 h-6 text-blue-500" />
                            </div>
                            <h2 className="text-xl font-bold mb-2 group-hover:text-blue-400 transition-colors">Course Assistant</h2>
                            <p className="text-gray-400 text-sm flex-1">Chat with your specialized RAG-powered tutor to clear doubts and get instant explanations on course materials.</p>
                            <div className="mt-4 flex items-center text-blue-500 text-sm font-semibold">
                                Open Chat <ChevronRight className="w-4 h-4 ml-1" />
                            </div>
                        </div>
                    </Link>
                </div>

                <section className="bg-gray-800 rounded-3xl p-8 border border-gray-700 relative overflow-hidden">
                    <div className="absolute -top-24 -right-24 w-48 h-48 bg-purple-600/20 rounded-full blur-3xl"></div>
                    <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-blue-600/20 rounded-full blur-3xl"></div>
                    
                    <div className="relative z-10 flex items-center space-x-3 mb-6">
                        <Compass className="w-8 h-8 text-purple-400" />
                        <h2 className="text-2xl font-bold text-white">Your Personalized Adaptive Path</h2>
                    </div>

                    {loading ? (
                        <div className="h-40 flex items-center justify-center">
                            <div className="animate-pulse flex space-x-2">
                                <div className="h-3 w-3 bg-purple-500 rounded-full"></div>
                                <div className="h-3 w-3 bg-purple-500 rounded-full"></div>
                                <div className="h-3 w-3 bg-purple-500 rounded-full"></div>
                            </div>
                        </div>
                    ) : (
                        <div className="bg-gray-900/50 rounded-2xl p-6 border border-gray-700/50">
                            <div className="text-gray-300 leading-relaxed whitespace-pre-wrap font-medium">
                                {learningPath}
                            </div>
                        </div>
                    )}
                </section>
            </div>
        </div>
    );
}
