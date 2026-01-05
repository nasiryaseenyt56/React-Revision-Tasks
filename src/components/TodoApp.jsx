import React, { useState } from 'react';

const TodoApp = () => {
    const [tasks, setTasks] = useState([]);
    const [inputValue, setInputValue] = useState('');

    const handleAddTask = (e) => {
        e.preventDefault();
        if (!inputValue.trim()) return;

        const newTask = {
            id: Date.now(),
            text: inputValue,
            completed: false
        };

        setTasks([...tasks, newTask]);
        setInputValue('');
    };

    const toggleTask = (id) => {
        setTasks(tasks.map(task =>
            task.id === id ? { ...task, completed: !task.completed } : task
        ));
    };

    const deleteTask = (id) => {
        setTasks(tasks.filter(task => task.id !== id));
    };

    const completedCount = tasks.filter(t => t.completed).length;

    return (
        <div className="max-w-md mx-auto p-6 bg-white rounded-xl shadow-md border border-gray-100 h-full">
            <h2 className="text-2xl font-bold mb-6 text-gray-800 flex justify-between items-center">
                Todo App
                <span className="text-sm font-normal bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full">
                    {completedCount}/{tasks.length} Done
                </span>
            </h2>

            <form onSubmit={handleAddTask} className="flex gap-2 mb-6">
                <input
                    type="text"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    placeholder="Add a new task..."
                    className="flex-1 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
                />
                <button
                    type="submit"
                    disabled={!inputValue.trim()}
                    className="px-4 py-2 bg-indigo-600 text-white font-bold rounded-lg hover:bg-indigo-700 transition disabled:opacity-50">
                    Add
                </button>
            </form>

            <div className="space-y-3 max-h-80 overflow-y-auto pr-1 custom-scrollbar">
                {tasks.length === 0 ? (
                    <p className="text-center text-gray-400 italic py-4">No tasks yet. Add some!</p>
                ) : (
                    tasks.map(task => (
                        <div
                            key={task.id}
                            className={`flex items-center justify-between p-3 rounded-lg border transition-all ${task.completed ? 'bg-gray-50 border-gray-200' : 'bg-white border-gray-200 hover:border-indigo-300'}`}
                        >
                            <div className="flex items-center gap-3 overflow-hidden">
                                <button
                                    onClick={() => toggleTask(task.id)}
                                    className={`w-5 h-5 rounded border flex items-center justify-center transition-colors ${task.completed ? 'bg-green-500 border-green-500 text-white' : 'border-gray-400 hover:border-green-500'}`}
                                >
                                    {task.completed && '✓'}
                                </button>
                                <span className={`truncate ${task.completed ? 'text-gray-400 line-through' : 'text-gray-700'}`}>
                                    {task.text}
                                </span>
                            </div>
                            <button
                                onClick={() => deleteTask(task.id)}
                                className="text-red-400 hover:text-red-600 p-1 rounded-md hover:bg-red-50 transition"
                                title="Delete task"
                            >
                                ✕
                            </button>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default TodoApp;
