
import React from 'react';

interface PremiumLayoutProps {
    sidebar: React.ReactNode;
    preview: React.ReactNode;
}

export const PremiumLayout: React.FC<PremiumLayoutProps> = ({ sidebar, preview }) => {
    return (
        <div className="flex h-screen w-full bg-white dark:bg-gray-950 overflow-hidden font-sans text-slate-900 dark:text-slate-50">
            {/* Left Control Panel - Scrollable */}
            <aside className="w-full lg:w-3/5 flex-shrink-0 h-full overflow-y-auto border-r border-slate-200/50 dark:border-slate-800/50 bg-white/80 dark:bg-slate-950/80 backdrop-blur-xl z-20 shadow-2xl shadow-slate-200/50 dark:shadow-none custom-scrollbar relative">
                <div className="p-8 lg:p-10 space-y-10">
                    {sidebar}
                </div>
            </aside>

            {/* Right Preview Stage - Fixed */}
            <main className="hidden lg:flex flex-1 h-full relative overflow-hidden bg-slate-50 dark:bg-slate-900/50 items-center justify-center">
                {preview}
            </main>
        </div>
    );
};
