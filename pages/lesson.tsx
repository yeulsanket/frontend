import React, { useState } from 'react';
import axios from 'axios';
import { Lightbulb, AlertTriangle, CheckCircle2 } from 'lucide-react';
import '../styles/globals.css';

export default function LessonInteraction() {
    const [answer, setAnswer] = useState('');
    const [feedback, setFeedback] = useState('');
    const [loading, setLoading] = useState(false);

    const question = "Why does ice float on water?";
    const concept = "Density and Hydrogen bonding of water";

    const handleSubmit = async () => {
        if (!answer) return;
        setLoading(true);
        try {
            const res = await axios.post('http://localhost:5000/api/ai/misconception', {
                studentAnswer: answer,
                question,
                concept
            });
            setFeedback(res.data.analysis);
        } catch (error) {
            console.error(error);
            setFeedback('Failed to analyze answer.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-900 text-gray-100 p-8 flex flex-col items-center pt-20">
            <div className="w-full max-w-2xl">
                <div className="flex items-center space-x-3 mb-6">
                    <Lightbulb className="w-8 h-8 text-yellow-400" />
                    <h1 className="text-2xl font-bold">Interactive Learning</h1>
                </div>

                <div className="bg-gray-800 rounded-xl p-6 border border-gray-700 mb-6 shadow-lg">
                    <h2 className="text-xl font-semibold mb-2">Question:</h2>
                    <p className="text-gray-300 text-lg mb-6">{question}</p>

                    <label className="block text-sm font-medium text-gray-400 mb-2">Your Answer:</label>
                    <textarea 
                        className="w-full bg-gray-900 border border-gray-700 rounded-lg p-4 text-gray-200 focus:outline-none focus:ring-2 focus:ring-yellow-500 transition-all min-h-[120px] mb-4"
                        placeholder="Explain your reasoning here..."
                        value={answer}
                        onChange={(e) => setAnswer(e.target.value)}
                    ></textarea>

                    <button 
                        onClick={handleSubmit}
                        disabled={loading}
                        className="w-full bg-yellow-500 hover:bg-yellow-600 text-gray-900 font-bold py-3 px-4 rounded-lg transition-colors flex justify-center items-center space-x-2"
                    >
                        <span>{loading ? 'Analyzing Reasoning...' : 'Submit Answer'}</span>
                    </button>
                </div>

                {feedback && (
                    <div className="bg-gradient-to-br from-gray-800 to-gray-800 border focus:outline-none border-blue-500/50 rounded-xl p-6 shadow-xl relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-1 h-full bg-blue-500"></div>
                        <div className="flex items-start space-x-3">
                            <CheckCircle2 className="w-6 h-6 text-blue-400 mt-1 flex-shrink-0" />
                            <div>
                                <h3 className="text-lg font-bold text-blue-400 mb-2">AI Feedback & Misconception Analysis</h3>
                                <p className="text-gray-300 leading-relaxed whitespace-pre-wrap">{feedback}</p>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
