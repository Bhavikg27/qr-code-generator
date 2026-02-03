
import React, { useState, useRef, useEffect } from 'react';
import { ChevronDownIcon } from './icons';

interface SelectProps {
    label?: string;
    value: string;
    onChange: (value: string) => void;
    options: { value: string; label: string }[];
    className?: string;
}

export const Select: React.FC<SelectProps> = ({ label, value, onChange, options, className = '' }) => {
    const [isOpen, setIsOpen] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);

    const selectedLabel = options.find((opt) => opt.value === value)?.label || value;

    // Handle clicking outside to close (fallback)
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    return (
        <div
            className="w-full relative"
            ref={containerRef}
            onMouseLeave={() => setIsOpen(false)}
        >
            {label && (
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                    {label}
                </label>
            )}

            <button
                type="button"
                onClick={() => setIsOpen(!isOpen)}
                className={`
                    w-full flex items-center justify-between text-left
                    appearance-none bg-white/50 dark:bg-slate-900/50 backdrop-blur-md
                    border border-slate-200 dark:border-slate-800 
                    text-slate-700 dark:text-slate-200 text-sm font-medium
                    rounded-xl py-3 pl-4 pr-3
                    shadow-sm transition-all duration-200
                    hover:border-indigo-400 dark:hover:border-indigo-500 hover:shadow-md
                    focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500
                    ${isOpen ? 'ring-2 ring-indigo-500/50 border-indigo-500' : ''}
                    ${className}
                `}
            >
                <span className="truncate block mr-2">{selectedLabel}</span>
                <ChevronDownIcon
                    className={`w-4 h-4 text-slate-400 transition-transform duration-200 flex-shrink-0 ${isOpen ? 'rotate-180 text-indigo-500' : ''}`}
                />
            </button>

            {/* Dropdown Menu Container (Invisible wrapper for positioning & gap bridging) */}
            <div
                className={`
                    absolute top-full left-0 right-0 pt-2 z-50
                    transition-all duration-200 origin-top
                    ${isOpen ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-95 -translate-y-2 pointer-events-none'}
                `}
            >
                {/* Visual Menu Box */}
                <div className="
                    bg-white dark:bg-slate-900 
                    border border-slate-200 dark:border-slate-700
                    rounded-xl shadow-xl shadow-slate-200/50 dark:shadow-slate-950/50
                    max-h-60 overflow-y-auto custom-scrollbar
                ">
                    <div className="p-1.5 space-y-0.5">
                        {options.map((option) => (
                            <button
                                key={option.value}
                                type="button"
                                onClick={() => {
                                    onChange(option.value);
                                    // Removed setIsOpen(false) to keep open on selection
                                }}
                                className={`
                                    w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-colors
                                    ${option.value === value
                                        ? 'bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400'
                                        : 'text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-indigo-600 dark:hover:text-indigo-300'}
                                `}
                            >
                                {option.label}
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};
