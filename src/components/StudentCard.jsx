import React from 'react';

const StudentCard = ({ name, rollNumber, batch, favoriteLanguage, theme = 'light' }) => {
  const isDark = theme === 'dark';
  return (
    <div className={`p-6 rounded-xl shadow-lg border w-full max-w-sm ${isDark ? 'bg-slate-800 text-white border-slate-700' : 'bg-white text-slate-800 border-slate-200'} transition-all duration-300 hover:shadow-xl hover:-translate-y-1`}>
      <div className="flex items-center justify-between mb-4">
        <div className={`w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold ${isDark ? 'bg-blue-600 text-white' : 'bg-blue-100 text-blue-600'}`}>
          {name.charAt(0)}
        </div>
        <span className={`text-xs px-2 py-1 rounded-full ${isDark ? 'bg-slate-700 text-slate-300' : 'bg-slate-100 text-slate-500'}`}>
          {batch}
        </span>
      </div>
      
      <h3 className="text-xl font-bold mb-2">{name}</h3>
      
      <div className="space-y-2 text-sm opacity-90">
        <div className="flex justify-between border-b border-dashed border-opacity-30 pb-2 border-current">
            <span className="font-semibold">Roll No:</span> 
            <span>{rollNumber}</span>
        </div>
        <div className="flex justify-between pt-1">
            <span className="font-semibold">Favorite Language:</span> 
            <span className="font-medium text-blue-500">{favoriteLanguage}</span>
        </div>
      </div>
    </div>
  );
};

export default StudentCard;
