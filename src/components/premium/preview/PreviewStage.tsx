
import React from 'react';

interface PreviewStageProps {
    children: React.ReactNode;
    actions?: React.ReactNode;
}

export const PreviewStage: React.FC<PreviewStageProps> = ({ children, actions }) => {
    return (
        <div className="relative w-full h-full flex flex-col items-center justify-center p-6 lg:p-8">
            {/* Animated Background */}
            <div className="absolute inset-0 z-0">
                <div className="absolute inset-0 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] dark:bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:24px_24px] opacity-40"></div>
                <div className="absolute top-0 left-0 right-0 h-[500px] bg-gradient-to-b from-white via-transparent to-transparent dark:from-slate-950 dark:to-transparent opacity-80"></div>

                {/* Abstract Orbs */}
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl animate-pulse"></div>
                <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
            </div>

            {/* Actions Bar */}
            {actions && (
                <div className="absolute top-8 right-8 z-20 flex gap-3">
                    {actions}
                </div>
            )}

            {/* Main Stage Card */}
            <div className="relative z-10 transition-all duration-500 ease-out transform hover:scale-[1.02]">
                <div className="absolute -inset-1 bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 rounded-[2rem] blur opacity-20 dark:opacity-30 animate-pulse"></div>
                <div className="relative bg-white/60 dark:bg-slate-900/60 backdrop-blur-2xl rounded-[1.75rem] p-6 shadow-2xl shadow-slate-200/50 dark:shadow-slate-950/50 ring-1 ring-white/50 dark:ring-slate-700/50 border border-white/20">
                    {children}
                </div>
            </div>

            <div className="absolute bottom-8 text-center z-10">
                <p className="text-sm font-medium text-slate-400 dark:text-slate-500">
                    Your generated QR code will appear here in real time.
                </p>
            </div>
        </div>
    );
};
