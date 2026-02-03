
import React from 'react';
import { TEMPLATES } from '../../../../constants';
import { QrCodeOptions } from '../../../../types';

interface TemplatesPanelProps {
    applyTemplate: (options: Partial<QrCodeOptions>) => void;
}

export const TemplatesPanel: React.FC<TemplatesPanelProps> = ({ applyTemplate }) => {
    return (
        <div className="space-y-6 animate-fade-in p-4 lg:p-6 h-full overflow-y-auto custom-scrollbar">
            <div>
                <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600 dark:from-indigo-400 dark:to-purple-400 mb-2">
                    Templates
                </h2>
                <p className="text-gray-500 dark:text-gray-400 text-sm mb-6">
                    Choose a professionally designed preset to get started quickly.
                </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {TEMPLATES.map(t => (
                    <button
                        key={t.name}
                        onClick={() => applyTemplate(t.options)}
                        className="group relative overflow-hidden rounded-xl border border-gray-200 dark:border-gray-700 hover:border-indigo-500 dark:hover:border-indigo-400 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 shadow-sm hover:shadow-md text-left"
                    >
                        <div className="w-full h-24 bg-gray-100 dark:bg-gray-800" style={{
                            background: t.options.dotsOptions?.gradient
                                ? `linear-gradient(${t.options.dotsOptions.gradient.rotation}deg, ${t.options.dotsOptions.gradient.colorStops[0].color}, ${t.options.dotsOptions.gradient.colorStops[1].color})`
                                : t.options.dotsOptions?.color
                        }}></div>
                        <div className="p-3 bg-white dark:bg-gray-800">
                            <span className="text-sm font-semibold text-gray-700 dark:text-gray-200 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                                {t.name}
                            </span>
                        </div>
                    </button>
                ))}
            </div>
        </div>
    );
};
