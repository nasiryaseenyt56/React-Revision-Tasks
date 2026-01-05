import React, { useState } from 'react';

const EmojiCounter = () => {
    const [count, setCount] = useState(0);


    const getEmoji = (c) => {
        if (c >= 10) return '🚀';
        if (c >= 7) return '🔥';
        if (c >= 3) return '😃';
        return '🙂';
    };

    const currentEmoji = getEmoji(count);

    const handleIncrease = () => setCount(prev => prev + 1);
    const handleDecrease = () => setCount(prev => (prev > 0 ? prev - 1 : 0));
    const handleReset = () => setCount(0);


    const message = count >= 10 ? "Wow! You reached 10! 🎉" : "";

    return (
        <div className="p-8 bg-white rounded-2xl shadow-xl text-center border border-indigo-50 max-w-sm w-full mx-auto">
            <h2 className="text-2xl font-bold mb-6 text-gray-800">Emoji Counter Game</h2>

            <div className="bg-indigo-50 rounded-full w-32 h-32 flex items-center justify-center mx-auto mb-6 relative group cursor-pointer transition-colors hover:bg-indigo-100">
                <div className="text-6xl group-hover:scale-125 transition-transform duration-300 select-none">
                    {currentEmoji}
                </div>
                <div className="absolute -bottom-2 bg-indigo-600 text-white px-3 py-1 rounded-full text-sm font-bold shadow-sm">
                    Count: {count}
                </div>
            </div>

            <div className="h-8 mb-4">
                {message && <div className="text-indigo-600 font-bold animate-bounce bg-indigo-50 inline-block px-4 py-1 rounded-full text-sm">{message}</div>}
            </div>

            <div className="flex justify-center gap-3">
                <button
                    onClick={handleDecrease}
                    disabled={count === 0}
                    className="px-4 py-2 bg-rose-50 text-rose-600 rounded-xl hover:bg-rose-100 font-medium transition active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed">
                    Decrease
                </button>
                <button
                    onClick={handleReset}
                    className="px-4 py-2 bg-slate-100 text-slate-600 rounded-xl hover:bg-slate-200 font-medium transition active:scale-95">
                    Reset
                </button>
                <button
                    onClick={handleIncrease}
                    className="px-4 py-2 bg-emerald-50 text-emerald-600 rounded-xl hover:bg-emerald-100 font-medium transition active:scale-95">
                    Increase
                </button>
            </div>
        </div>
    );
};

export default EmojiCounter;
