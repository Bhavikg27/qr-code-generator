import React from 'react';
import { Card } from '../ui/Card';
import { Accordion } from '../ui/Accordion';
import { Input } from '../ui/Input';
import { Select } from '../ui/Select';
import { ColorPicker } from '../ui/ColorPicker';
import { SparklesIcon, PaintBrushIcon, CodeIcon, ImageIcon, XIcon } from '../ui/icons';
import { QrCodeOptions, DotType, CornerSquareType, CornerDotType } from '../../../types';
import { TEMPLATES, DOT_TYPES, CORNER_SQUARE_TYPES, CORNER_DOT_TYPES } from '../../../constants';

interface QRControlsProps {
    qrData: string;
    setQrData: (data: string) => void;
    qrOptions: QrCodeOptions;
    handleOptionChange: (key: keyof QrCodeOptions, value: any) => void;
    handleNestedOptionChange: (optionKey: any, nestedKey: any, value: any) => void;
    handleGradientChange: (optionKey: 'dotsOptions' | 'backgroundOptions', index: number, color: string) => void;
    onFileChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    removeLogo: () => void;
    applyTemplate: (options: Partial<QrCodeOptions>) => void;
    onRandomize: () => void;
    onReset: () => void;
}

export const QRControls: React.FC<QRControlsProps> = ({
    qrData,
    setQrData,
    qrOptions,
    handleNestedOptionChange,
    handleGradientChange,
    onFileChange,
    removeLogo,
    applyTemplate,
    onRandomize,
    onReset
}) => {
    const isGradientEnabled = qrOptions.dotsOptions.gradient?.colorStops[0].color !== qrOptions.dotsOptions.gradient?.colorStops[1].color;

    return (
        <div className="space-y-6">
            <Card>
                <div className="flex flex-col space-y-4">
                    <div className="flex flex-col space-y-4">
                        <div className="flex justify-between items-center">
                            <h2 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600 dark:from-indigo-400 dark:to-purple-400">
                                Creator Studio
                            </h2>
                            <div className="flex space-x-2">
                                <button onClick={onRandomize} className="text-sm px-3 py-1.5 bg-indigo-50 text-indigo-600 rounded-lg hover:bg-indigo-100 dark:bg-indigo-900/30 dark:text-indigo-400 transition-colors">
                                    🎲 Randomize
                                </button>
                                <button onClick={onReset} className="text-sm px-3 py-1.5 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 transition-colors">
                                    ↺ Reset
                                </button>
                            </div>
                        </div>
                        <div className="flex space-x-2">
                            <button onClick={onRandomize} className="text-sm px-3 py-1.5 bg-indigo-50 text-indigo-600 rounded-lg hover:bg-indigo-100 dark:bg-indigo-900/30 dark:text-indigo-400 transition-colors">
                                🎲 Randomize
                            </button>
                            <button onClick={onReset} className="text-sm px-3 py-1.5 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 transition-colors">
                                ↺ Reset
                            </button>
                        </div>
                    </div>
                    <Input
                        label="Destination URL or Text"
                        value={qrData}
                        onChange={(e) => setQrData(e.target.value)}
                        placeholder="https://example.com"
                        description="Enter the content you want to encode."
                    />
                </div>
            </Card>

            <div className="space-y-4">
                <Accordion title="Quick Templates" icon={<SparklesIcon className="w-5 h-5" />} defaultOpen>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                        {TEMPLATES.map(t => (
                            <button
                                key={t.name}
                                onClick={() => applyTemplate(t.options)}
                                className="group relative overflow-hidden rounded-xl border border-gray-200 dark:border-gray-700 hover:border-indigo-500 dark:hover:border-indigo-400 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 shadow-sm hover:shadow-md"
                            >
                                <div className="w-full h-16 bg-gray-100 dark:bg-gray-800" style={{
                                    background: t.options.dotsOptions?.gradient
                                        ? `linear-gradient(${t.options.dotsOptions.gradient.rotation}deg, ${t.options.dotsOptions.gradient.colorStops[0].color}, ${t.options.dotsOptions.gradient.colorStops[1].color})`
                                        : t.options.dotsOptions?.color
                                }}></div>
                                <div className="p-2 bg-white dark:bg-gray-800">
                                    <span className="text-xs font-medium text-gray-600 dark:text-gray-300 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                                        {t.name}
                                    </span>
                                </div>
                            </button>
                        ))}
                    </div>
                </Accordion>

                <Accordion title="Appearance & Colors" icon={<PaintBrushIcon className="w-5 h-5" />}>
                    <div className="space-y-6">
                        <ColorPicker
                            id="dot-color1"
                            label="Primary Color"
                            value={qrOptions.dotsOptions.gradient?.colorStops[0].color || '#000000'}
                            onChange={e => handleGradientChange('dotsOptions', 0, e.target.value)}
                        />
                        <ColorPicker
                            id="dot-color2"
                            label="Secondary Color (Gradient)"
                            value={qrOptions.dotsOptions.gradient?.colorStops[1].color || '#000000'}
                            onChange={e => handleGradientChange('dotsOptions', 1, e.target.value)}
                        />

                        <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-100 dark:border-gray-700/50">
                            <ColorPicker
                                id="corner-square-color"
                                label="Corner Squares"
                                value={qrOptions.cornersSquareOptions.color || '#000000'}
                                onChange={e => handleNestedOptionChange('cornersSquareOptions', 'color', e.target.value)}
                            />
                            <ColorPicker
                                id="corner-dot-color"
                                label="Corner Dots"
                                value={qrOptions.cornersDotOptions.color || '#000000'}
                                onChange={e => handleNestedOptionChange('cornersDotOptions', 'color', e.target.value)}
                            />
                        </div>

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

                        <div className="pt-4 border-t border-gray-100 dark:border-gray-700/50">
                            <ColorPicker
                                id="bg-color"
                                label="Background Color"
                                value={qrOptions.backgroundOptions.color}
                                onChange={e => handleNestedOptionChange('backgroundOptions', 'color', e.target.value)}
                            />
                        </div>
                    </div>
                </Accordion>

                <Accordion title="Shapes & Style" icon={<CodeIcon className="w-5 h-5" />}>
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

                <Accordion title="Logo Overlay" icon={<ImageIcon className="w-5 h-5" />}>
                    <div className="space-y-6">
                        {!qrOptions.image ? (
                            <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-gray-300 dark:border-gray-600 border-dashed rounded-xl cursor-pointer bg-gray-50 dark:bg-gray-800/50 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
                                <div className="flex flex-col items-center justify-center pt-5 pb-6">
                                    <ImageIcon className="w-8 h-8 text-gray-400 mb-2" />
                                    <p className="text-sm text-gray-500 dark:text-gray-400"><span className="font-semibold">Click to upload</span> or drag and drop</p>
                                    <p className="text-xs text-gray-500 dark:text-gray-400">PNG, JPG or SVG (MAX. 2MB)</p>
                                </div>
                                <input type="file" className="hidden" accept="image/*" onChange={onFileChange} />
                            </label>
                        ) : (
                            <div className="relative w-full p-4 bg-gray-50 dark:bg-gray-800/50 rounded-xl border border-gray-200 dark:border-gray-700 flex items-center justify-between">
                                <div className="flex items-center space-x-4">
                                    <img src={qrOptions.image} alt="Logo" className="w-16 h-16 object-contain bg-white rounded-lg p-1 border border-gray-200" />
                                    <div>
                                        <p className="text-sm font-medium text-gray-700 dark:text-gray-200">Current Logo</p>
                                        <button onClick={removeLogo} className="text-xs text-red-500 hover:text-red-600 font-medium">Remove Logo</button>
                                    </div>
                                </div>
                                <button onClick={removeLogo} className="p-2 text-gray-400 hover:text-red-500 transition-colors"><XIcon className="w-5 h-5" /></button>
                            </div>
                        )}

                        {qrOptions.image && (
                            <div className="space-y-4 p-4 bg-gray-50 dark:bg-gray-900/30 rounded-xl">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Logo Size</label>
                                    <input
                                        type="range"
                                        min="0.1"
                                        max="0.7"
                                        step="0.05"
                                        value={qrOptions.imageOptions.imageSize}
                                        onChange={e => handleNestedOptionChange('imageOptions', 'imageSize', Number(e.target.value))}
                                        className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Logo Margin</label>
                                    <input
                                        type="range"
                                        min="0"
                                        max="20"
                                        step="1"
                                        value={qrOptions.imageOptions.margin}
                                        onChange={e => handleNestedOptionChange('imageOptions', 'margin', Number(e.target.value))}
                                        className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                                    />
                                </div>
                            </div>
                        )}
                    </div>
                </Accordion>
            </div>
        </div>
    );
};
