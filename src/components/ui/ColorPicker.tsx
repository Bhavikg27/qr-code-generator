import React from 'react';

interface ColorPickerProps {
    id: string;
    label: string;
    value: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export const ColorPicker: React.FC<ColorPickerProps> = ({ id, label, value, onChange }) => {
    return (
        <div className="group">
            <label htmlFor={id} className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1.5 ml-1 transition-colors group-hover:text-indigo-600 dark:group-hover:text-indigo-400">
                {label}
            </label>
            <div className="relative flex items-center">
                <div className="relative flex-shrink-0 w-10 h-10 ml-1 mr-3 rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700 shadow-sm transition-transform group-hover:scale-105">
                    <input
                        type="color"
                        value={value}
                        onChange={onChange}
                        className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[150%] h-[150%] p-0 border-none cursor-pointer"
                    />
                </div>
                <input
                    id={id}
                    type="text"
                    value={value.toUpperCase()}
                    onChange={onChange}
                    className="flex-1 px-4 py-2 bg-gray-50 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-700 rounded-xl text-sm font-mono text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all duration-200 uppercase"
                />
            </div>
        </div>
    );
};
