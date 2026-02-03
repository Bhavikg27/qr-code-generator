import React, { useState } from 'react';
import { ChevronDownIcon } from './icons';

interface AccordionProps {
    title: string;
    icon?: React.ReactNode;
    children: React.ReactNode;
    defaultOpen?: boolean;
}

export const Accordion: React.FC<AccordionProps> = ({ title, icon, children, defaultOpen = false }) => {
    const [isOpen, setIsOpen] = useState(defaultOpen);

    return (
        <div className="border rounded-xl border-gray-200 dark:border-gray-700 overflow-hidden bg-white dark:bg-gray-800 transition-all duration-300 hover:shadow-md">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-full flex justify-between items-center p-4 text-left focus:outline-none bg-gray-50/50 dark:bg-gray-800/50 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
            >
                <div className="flex items-center space-x-3">
                    {icon && <span className="text-indigo-500 bg-indigo-50 dark:bg-indigo-900/30 p-2 rounded-lg">{icon}</span>}
                    <span className="font-semibold text-gray-700 dark:text-gray-200">{title}</span>
                </div>
                <ChevronDownIcon
                    className={`w-5 h-5 text-gray-400 dark:text-gray-500 transform transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
                />
            </button>
            <div
                className={`overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-[1000px] opacity-100' : 'max-h-0 opacity-0'}`}
            >
                <div className="p-5 border-t border-gray-100 dark:border-gray-700/50 bg-white dark:bg-gray-800">
                    {children}
                </div>
            </div>
        </div>
    );
};
