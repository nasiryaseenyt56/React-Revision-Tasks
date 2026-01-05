import React, { useState, useEffect } from 'react';

const JokeGenerator = () => {
    const [joke, setJoke] = useState(null);
    const [loading, setLoading] = useState(true);

    const fetchJoke = async () => {
        setLoading(true);
        try {

            const response = await fetch('https://official-joke-api.appspot.com/random_joke');
            const data = await response.json();
            setJoke(data);
        } catch (error) {
            console.error("Error fetching joke:", error);
            setJoke({ setup: "Why did the developer go broke?", punchline: "Because he used up all his cache. (API Error)" });
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchJoke();
    }, []);

    return (
        <div className="bg-gradient-to-br from-amber-50 to-orange-50 p-8 rounded-2xl shadow-md text-center border border-amber-100 h-full flex flex-col justify-center">
            <div className="mb-6">
                <span className="text-4xl">😂</span>
            </div>

            {loading ? (
                <div className="space-y-3 animate-pulse">
                    <div className="h-4 bg-amber-200 rounded w-3/4 mx-auto"></div>
                    <div className="h-4 bg-amber-200 rounded w-1/2 mx-auto"></div>
                </div>
            ) : (
                <div className="mb-8 min-h-[100px]">
                    <p className="text-xl font-medium text-slate-800 mb-4 font-serif italic">"{joke?.setup}"</p>
                    <p className="text-lg font-bold text-amber-600 animate-fade-in">{joke?.punchline}</p>
                </div>
            )}

            <button
                onClick={fetchJoke}
                disabled={loading}
                className="px-6 py-3 bg-slate-900 text-white font-bold rounded-xl hover:bg-slate-800 transition shadow-lg active:scale-95 disabled:opacity-70 disabled:cursor-not-allowed mx-auto"
            >
                {loading ? 'Thinking...' : 'Get Another Joke'}
            </button>
        </div>
    );
};

export default JokeGenerator;
