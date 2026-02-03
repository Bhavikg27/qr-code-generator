
import React from 'react';

interface ColorInputProps {
    label: string;
    value: string;
    onChange: (color: string) => void;
}

export const ColorInput: React.FC<ColorInputProps> = ({ label, value, onChange }) => {
    return (
        <div>
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                {label}
            </label>
            <div className="flex items-center gap-3 group">
                <div className="relative w-10 h-10 rounded-full overflow-hidden ring-2 ring-slate-100 dark:ring-slate-800 shadow-sm transition-transform group-hover:scale-105 active:scale-95">
                    <input
                        type="color"
                        value={value}
                        onChange={(e) => onChange(e.target.value)}
                        className="absolute inset-0 w-[150%] h-[150%] -top-1/4 -left-1/4 p-0 m-0 border-0 cursor-pointer"
                    />
                </div>
                <div className="flex-1">
                    <input
                        type="text"
                        value={value.toUpperCase()}
                        onChange={(e) => onChange(e.target.value)}
                        className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 text-sm font-mono rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all uppercase"
                        maxLength={7}
                    />
                </div>
            </div>
        </div>
    );
};
