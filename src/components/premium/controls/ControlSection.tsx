
import React, { useState } from 'react';
import { ChevronDownIcon } from '../../ui/icons';

interface ControlSectionProps {
    title: string;
    children: React.ReactNode;
    defaultOpen?: boolean;
    description?: string;
}

export const ControlSection: React.FC<ControlSectionProps> = ({ title, children, defaultOpen = true, description }) => {
    const [isOpen, setIsOpen] = useState(defaultOpen);

    return (
        <div className="group">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-full flex items-center justify-between py-2 text-left focus:outline-none"
            >
                <div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 tracking-tight group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                        {title}
                    </h3>
                    {description && (
                        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 font-medium">{description}</p>
                    )}
                </div>
                <div className={`p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-all ${isOpen ? 'rotate-180 bg-slate-50 dark:bg-slate-900' : ''}`}>
                    <ChevronDownIcon className="w-5 h-5 text-slate-400" />
                </div>
            </button>

            <div
                className={`overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-[1000px] opacity-100 mt-6' : 'max-h-0 opacity-0'}`}
            >
                <div className="space-y-6 pl-1">
                    {children}
                </div>
            </div>
        </div>
    );
};
