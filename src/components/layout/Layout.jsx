import React from 'react';


export const Header = ({ children }) => (
    <header className="bg-white shadow-sm border-b sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
            {children || <span className="font-bold text-xl">Default Header</span>}
        </div>
    </header>
);

export const Sidebar = ({ children }) => (
    <aside className="w-64 bg-slate-800 text-white hidden md:block flex-shrink-0 min-h-[calc(100vh-4rem)]">
        <div className="p-4">
            {children || <nav className="space-y-2"><div className="p-2 bg-slate-700 rounded">Menu Item</div></nav>}
        </div>
    </aside>
);

export const Footer = ({ children }) => (
    <footer className="bg-slate-900 text-slate-400 py-6 mt-auto">
        <div className="max-w-7xl mx-auto px-4 text-center">
            {children || <p>&copy; 2024 React Revision. All rights reserved.</p>}
        </div>
    </footer>
);

export const Main = ({ children }) => (
    <main className="flex-1 p-6 bg-gray-50 overflow-y-auto">
        {children}
    </main>
);


const Layout = ({ children }) => {
    return (
        <div className="min-h-screen flex flex-col">
        
            {children}
        </div>
    );
};

export default Layout;
