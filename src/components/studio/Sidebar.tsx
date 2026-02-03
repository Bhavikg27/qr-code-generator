
import React from 'react';
import { SparklesIcon, PaintBrushIcon, CodeIcon, ImageIcon, SettingsIcon, LayersIcon } from '../ui/icons';

export type ActivePanel = 'content' | 'templates' | 'style' | 'logo' | 'settings';

interface SidebarProps {
    activePanel: ActivePanel;
    setActivePanel: (panel: ActivePanel) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activePanel, setActivePanel }) => {
    const navItems = [
        { id: 'content', icon: LayersIcon, label: 'Content' },
        { id: 'templates', icon: SparklesIcon, label: 'Templates' },
        { id: 'style', icon: PaintBrushIcon, label: 'Style' },
        { id: 'logo', icon: ImageIcon, label: 'Logo' },
    ] as const;

    return (
        <aside className="w-20 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 flex flex-col items-center py-6 z-30">
            <div className="mb-8">
                <div className="w-10 h-10 bg-gradient-to-tr from-indigo-500 to-purple-500 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/30">
                    <CodeIcon className="w-6 h-6 text-white" />
                </div>
            </div>

            <nav className="flex-1 space-y-4 w-full px-2">
                {navItems.map((item) => (
                    <button
                        key={item.id}
                        onClick={() => setActivePanel(item.id)}
                        className={`w-full p-3 rounded-xl flex flex-col items-center justify-center gap-1 transition-all duration-200 group relative
                            ${activePanel === item.id
                                ? 'bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400'
                                : 'text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-gray-200'
                            }`}
                    >
                        <item.icon className={`w-6 h-6 transition-transform duration-200 ${activePanel === item.id ? 'scale-110' : 'group-hover:scale-110'}`} />
                        <span className="text-[10px] font-medium">{item.label}</span>

                        {activePanel === item.id && (
                            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-indigo-500 rounded-r-full" />
                        )}
                    </button>
                ))}
            </nav>

            <div className="w-full px-2 mt-auto">
                <button
                    onClick={() => setActivePanel('settings')}
                    className={`w-full p-3 rounded-xl flex flex-col items-center justify-center gap-1 transition-all duration-200
                        ${activePanel === 'settings'
                            ? 'bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-gray-100'
                            : 'text-gray-400 hover:text-gray-600 dark:hover:text-gray-300'
                        }`}
                >
                    <SettingsIcon className="w-6 h-6" />
                </button>
            </div>
        </aside>
    );
};
