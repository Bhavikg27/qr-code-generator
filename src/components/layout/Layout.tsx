import React from 'react';
import { CodeIcon } from '../ui/icons';

interface LayoutProps {
    children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
    return (
        <div className="min-h-screen font-sans text-gray-800 dark:text-gray-200 bg-gray-50 dark:bg-gray-950 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-indigo-100 via-gray-50 to-gray-50 dark:from-indigo-950/20 dark:via-gray-950 dark:to-gray-950 transition-colors duration-300">
            <header className="sticky top-0 z-50 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-gray-200/50 dark:border-gray-800/50 shadow-sm">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-16">
                        <div className="flex items-center space-x-3 group">
                            <div className="p-2 bg-indigo-600 rounded-lg shadow-lg shadow-indigo-500/30 transform group-hover:rotate-6 transition-transform duration-300">
                                <CodeIcon className="w-6 h-6 text-white" />
                            </div>
                            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-400">
                                QR Code Studio
                            </span>
                        </div>
                        {/* Potential place for a theme toggle or user menu */}
                    </div>
                </div>
            </header>
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12 animate-fade-in relative">
                {children}
            </main>
        </div>
    );
};
