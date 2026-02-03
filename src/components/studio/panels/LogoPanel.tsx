
import React from 'react';
import { Card } from '../../ui/Card';
import { ImageIcon, XIcon } from '../../ui/icons';
import { QrCodeOptions } from '../../../../types';

interface LogoPanelProps {
    qrOptions: QrCodeOptions;
    handleNestedOptionChange: (optionKey: any, nestedKey: any, value: any) => void;
    onFileChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    removeLogo: () => void;
}

export const LogoPanel: React.FC<LogoPanelProps> = ({
    qrOptions,
    handleNestedOptionChange,
    onFileChange,
    removeLogo,
}) => {
    return (
        <div className="space-y-6 animate-fade-in p-4 lg:p-6 h-full overflow-y-auto custom-scrollbar">
            <div>
                <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600 dark:from-indigo-400 dark:to-purple-400 mb-2">
                    Logo
                </h2>
                <p className="text-gray-500 dark:text-gray-400 text-sm mb-6">
                    Add your brand logo to the center of the QR code.
                </p>
            </div>

            <div className="space-y-6">
                {!qrOptions.image ? (
                    <label className="flex flex-col items-center justify-center w-full h-48 border-2 border-gray-300 dark:border-gray-600 border-dashed rounded-2xl cursor-pointer bg-gray-50 dark:bg-gray-800/50 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors group">
                        <div className="flex flex-col items-center justify-center pt-5 pb-6">
                            <div className="w-12 h-12 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-200">
                                <ImageIcon className="w-6 h-6 text-gray-400 group-hover:text-indigo-500 transition-colors" />
                            </div>
                            <p className="text-sm text-gray-500 dark:text-gray-400"><span className="font-semibold text-indigo-500">Click to upload</span> or drag and drop</p>
                            <p className="text-xs text-gray-400 dark:text-gray-500 mt-2">PNG, JPG or SVG (MAX. 2MB)</p>
                        </div>
                        <input type="file" className="hidden" accept="image/*" onChange={onFileChange} />
                    </label>
                ) : (
                    <Card className="!p-4">
                        <div className="flex items-center justify-between mb-6">
                            <div className="flex items-center space-x-4">
                                <div className="p-2 bg-white rounded-lg border border-gray-100 shadow-sm">
                                    <img src={qrOptions.image} alt="Logo" className="w-12 h-12 object-contain" />
                                </div>
                                <div>
                                    <p className="text-sm font-semibold text-gray-900 dark:text-gray-100">Current Logo</p>
                                    <button onClick={removeLogo} className="text-xs text-red-500 hover:text-red-600 font-medium">Remove</button>
                                </div>
                            </div>
                        </div>

                        <div className="space-y-5">
                            <div>
                                <div className="flex justify-between mb-2">
                                    <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Size</label>
                                    <span className="text-xs font-mono text-gray-400">{Math.round(qrOptions.imageOptions.imageSize * 100)}%</span>
                                </div>
                                <input
                                    type="range"
                                    min="0.1"
                                    max="0.5"
                                    step="0.05"
                                    value={qrOptions.imageOptions.imageSize}
                                    onChange={e => handleNestedOptionChange('imageOptions', 'imageSize', Number(e.target.value))}
                                    className="w-full h-1 bg-gray-200 dark:bg-gray-700 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                                />
                            </div>
                            <div>
                                <div className="flex justify-between mb-2">
                                    <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Margin</label>
                                    <span className="text-xs font-mono text-gray-400">{qrOptions.imageOptions.margin}px</span>
                                </div>
                                <input
                                    type="range"
                                    min="0"
                                    max="20"
                                    step="1"
                                    value={qrOptions.imageOptions.margin}
                                    onChange={e => handleNestedOptionChange('imageOptions', 'margin', Number(e.target.value))}
                                    className="w-full h-1 bg-gray-200 dark:bg-gray-700 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                                />
                            </div>
                        </div>
                    </Card>
                )}
            </div>
        </div>
    );
};
