
import React from 'react';
import { ColorPicker } from '../../ui/ColorPicker';
import { Select } from '../../ui/Select';
import { Accordion } from '../../ui/Accordion';
import { QrCodeOptions, DotType, CornerSquareType, CornerDotType } from '../../../../types';
import { DOT_TYPES, CORNER_SQUARE_TYPES, CORNER_DOT_TYPES } from '../../../../constants';
import { PaintBrushIcon, CodeIcon } from '../../ui/icons';

interface DesignPanelProps {
    qrOptions: QrCodeOptions;
    handleOptionChange: (key: keyof QrCodeOptions, value: any) => void;
    handleNestedOptionChange: (optionKey: any, nestedKey: any, value: any) => void;
    handleGradientChange: (optionKey: 'dotsOptions' | 'backgroundOptions', index: number, color: string) => void;
}

export const DesignPanel: React.FC<DesignPanelProps> = ({
    qrOptions,
    handleNestedOptionChange,
    handleGradientChange,
}) => {
    const isGradientEnabled = qrOptions.dotsOptions.gradient?.colorStops[0].color !== qrOptions.dotsOptions.gradient?.colorStops[1].color;

    return (
        <div className="space-y-6 animate-fade-in p-4 lg:p-6 h-full overflow-y-auto custom-scrollbar">
            <div>
                <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600 dark:from-indigo-400 dark:to-purple-400 mb-2">
                    Style & Colors
                </h2>
                <p className="text-gray-500 dark:text-gray-400 text-sm mb-6">
                    Customize the look and feel of your QR code to match your brand.
                </p>
            </div>

            <div className="space-y-6">
                <Accordion title="Colors" icon={<PaintBrushIcon className="w-5 h-5" />} defaultOpen>
                    <div className="space-y-6">
                        <div className="space-y-4">
                            <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400 dark:text-gray-500">Dots</h3>
                            <ColorPicker
                                id="dot-color1"
                                label="Primary Color"
                                value={qrOptions.dotsOptions.gradient?.colorStops[0].color || '#000000'}
                                onChange={e => handleGradientChange('dotsOptions', 0, e.target.value)}
                            />
                            <ColorPicker
                                id="dot-color2"
                                label="Secondary Color"
                                value={qrOptions.dotsOptions.gradient?.colorStops[1].color || '#000000'}
                                onChange={e => handleGradientChange('dotsOptions', 1, e.target.value)}
                            />
                            {isGradientEnabled && (
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                                        Gradient Rotation
                                    </label>
                                    <input
                                        type="range"
                                        min="0"
                                        max="360"
                                        value={qrOptions.dotsOptions.gradient?.rotation || 0}
                                        onChange={e => handleNestedOptionChange('dotsOptions', 'gradient', { ...qrOptions.dotsOptions.gradient, rotation: Number(e.target.value) })}
                                        className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                                    />
                                </div>
                            )}
                        </div>

                        <div className="space-y-4 pt-4 border-t border-gray-100 dark:border-gray-800">
                            <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400 dark:text-gray-500">Corners</h3>
                            <div className="grid grid-cols-2 gap-4">
                                <ColorPicker
                                    id="corner-square-color"
                                    label="Squares"
                                    value={qrOptions.cornersSquareOptions.color || '#000000'}
                                    onChange={e => handleNestedOptionChange('cornersSquareOptions', 'color', e.target.value)}
                                />
                                <ColorPicker
                                    id="corner-dot-color"
                                    label="Dots"
                                    value={qrOptions.cornersDotOptions.color || '#000000'}
                                    onChange={e => handleNestedOptionChange('cornersDotOptions', 'color', e.target.value)}
                                />
                            </div>
                        </div>

                        <div className="pt-4 border-t border-gray-100 dark:border-gray-800">
                            <ColorPicker
                                id="bg-color"
                                label="Background"
                                value={qrOptions.backgroundOptions.color}
                                onChange={e => handleNestedOptionChange('backgroundOptions', 'color', e.target.value)}
                            />
                        </div>
                    </div>
                </Accordion>

                <Accordion title="Shapes" icon={<CodeIcon className="w-5 h-5" />} defaultOpen>
                    <div className="space-y-4">
                        <Select
                            label="Dot Pattern"
                            value={qrOptions.dotsOptions.type}
                            onChange={e => handleNestedOptionChange('dotsOptions', 'type', e.target.value as DotType)}
                            options={DOT_TYPES.map(t => ({ value: t, label: t.charAt(0).toUpperCase() + t.slice(1).replace('-', ' ') }))}
                        />
                        <div className="grid grid-cols-2 gap-4">
                            <Select
                                label="Corner Squares"
                                value={qrOptions.cornersSquareOptions.type}
                                onChange={e => handleNestedOptionChange('cornersSquareOptions', 'type', e.target.value as CornerSquareType)}
                                options={CORNER_SQUARE_TYPES.map(t => ({ value: t, label: t.charAt(0).toUpperCase() + t.slice(1).replace('-', ' ') }))}
                            />
                            <Select
                                label="Corner Dots"
                                value={qrOptions.cornersDotOptions.type}
                                onChange={e => handleNestedOptionChange('cornersDotOptions', 'type', e.target.value as CornerDotType)}
                                options={CORNER_DOT_TYPES.map(t => ({ value: t, label: t.charAt(0).toUpperCase() + t.slice(1).replace('-', ' ') }))}
                            />
                        </div>
                    </div>
                </Accordion>
            </div>
        </div>
    );
};
