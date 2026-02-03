
import React, { useState, useEffect, useRef, useCallback } from 'react';
import type { QrCodeOptions, DotType, CornerSquareType, CornerDotType } from './types';
import { TEMPLATES, DOT_TYPES, CORNER_SQUARE_TYPES, CORNER_DOT_TYPES } from './constants';
import { PremiumLayout } from './src/components/premium/PremiumLayout';
import { PreviewStage } from './src/components/premium/preview/PreviewStage';
import { ControlSection } from './src/components/premium/controls/ControlSection';
import { ColorInput } from './src/components/premium/controls/ColorInput';
import { Input } from './src/components/ui/Input';
import { Select } from './src/components/ui/Select';
import { LayersIcon, SparklesIcon, PaintBrushIcon, ImageIcon, DownloadIcon } from './src/components/ui/icons';

declare var QRCodeStyling: any;

export default function App() {
    // QR State
    const [qrData, setQrData] = useState<string>('https://gemini.google.com/');
    const [qrOptions, setQrOptions] = useState<QrCodeOptions>({
        width: 1000,
        height: 1000,
        data: 'https://gemini.google.com/',
        image: '',
        margin: 10,
        qrOptions: { typeNumber: 0, mode: 'Byte', errorCorrectionLevel: 'Q' },
        imageOptions: { hideBackgroundDots: true, imageSize: 0.4, margin: 10, crossOrigin: 'anonymous' },
        dotsOptions: { type: 'rounded', color: '#0f172a', gradient: { type: 'linear', rotation: 0, colorStops: [{ offset: 0, color: '#0f172a' }, { offset: 1, color: '#334155' }] } },
        backgroundOptions: { color: '#ffffff', gradient: undefined },
        cornersSquareOptions: { type: 'extra-rounded', color: '#0f172a' },
        cornersDotOptions: { type: 'dot', color: '#0f172a' },
    });
    const [qrCode, setQrCode] = useState<any>(null);
    const qrRef = useRef<HTMLDivElement>(null);

    // Initialization
    useEffect(() => {
        const initQr = () => {
            if (typeof QRCodeStyling !== 'undefined' && qrRef.current) {
                const qrCodeInstance = new QRCodeStyling({
                    ...qrOptions,
                    width: 1000,
                    height: 1000,
                    data: qrData,
                });
                qrRef.current.innerHTML = '';
                qrCodeInstance.append(qrRef.current);
                setQrCode(qrCodeInstance);
            }
        };

        if (typeof QRCodeStyling === 'undefined') {
            const checkInterval = setInterval(() => {
                if (typeof QRCodeStyling !== 'undefined') {
                    clearInterval(checkInterval);
                    initQr();
                }
            }, 100);
        } else {
            initQr();
        }
    }, []);

    // Updates
    useEffect(() => {
        if (!qrCode) return;
        qrCode.update({ ...qrOptions, data: qrData });
    }, [qrData, qrOptions, qrCode]);

    // Handlers
    const handleOptionChange = useCallback(<K extends keyof QrCodeOptions>(key: K, value: QrCodeOptions[K]) => {
        setQrOptions(prev => ({ ...prev, [key]: value }));
    }, []);

    const handleNestedOptionChange = <T extends keyof QrCodeOptions, K extends keyof QrCodeOptions[T]>(
        optionKey: T,
        nestedKey: K,
        value: QrCodeOptions[T][K]
    ) => {
        setQrOptions(prev => ({
            ...prev,
            [optionKey]: {
                ...prev[optionKey],
                [nestedKey]: value,
            },
        }));
    };

    const handleGradientChange = (optionKey: 'dotsOptions' | 'backgroundOptions', index: number, color: string) => {
        setQrOptions(prev => {
            const newOptions = { ...prev };
            if (!newOptions[optionKey].gradient) {
                newOptions[optionKey].gradient = { type: 'linear', rotation: 0, colorStops: [{ offset: 0, color: '#000000' }, { offset: 1, color: '#000000' }] };
            }
            if (newOptions[optionKey].gradient) {
                newOptions[optionKey].gradient!.colorStops[index].color = color;
            }
            return newOptions;
        });
    }

    const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (event) => {
                handleOptionChange('image', event.target?.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const removeLogo = () => {
        handleOptionChange('image', '');
    };

    const applyTemplate = (options: Partial<QrCodeOptions>) => {
        setQrOptions(prev => ({ ...prev, ...options }));
    };

    const onDownload = (extension: 'png' | 'svg') => {
        qrCode?.download({ name: 'premium_qr', extension });
    };

    // Sidebar Content
    const SidebarContent = (
        <div className="space-y-8 animate-fade-in">
            {/* Header */}
            <div>
                <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">QR Studio</h1>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-2 gap-x-12 items-start">

                {/* Column 1: Content & Templates */}
                <div className="space-y-8 xl:pr-12 xl:border-r border-slate-200/50 dark:border-slate-800/50">
                    <ControlSection title="Content" description="Destination URL or Text">
                        <Input
                            label="Data"
                            value={qrData}
                            onChange={(e) => setQrData(e.target.value)}
                            placeholder="https://example.com"
                            className="!bg-slate-50 dark:!bg-slate-900 !border-slate-200 dark:!border-slate-800 focus:!ring-indigo-500"
                        />
                    </ControlSection>

                    <div className="h-px bg-slate-100 dark:bg-slate-800 xl:hidden" />

                    <ControlSection title="Templates" description="Professional presets">
                        <div className="grid grid-cols-2 gap-3">
                            {TEMPLATES.map(t => (
                                <button
                                    key={t.name}
                                    onClick={() => applyTemplate(t.options)}
                                    className="group relative overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800 hover:border-indigo-500 dark:hover:border-indigo-400 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 shadow-sm hover:shadow-md text-left"
                                >
                                    <div className="w-full h-16 bg-slate-100 dark:bg-slate-800" style={{
                                        background: t.options.dotsOptions?.gradient
                                            ? `linear-gradient(${t.options.dotsOptions.gradient.rotation}deg, ${t.options.dotsOptions.gradient.colorStops[0].color}, ${t.options.dotsOptions.gradient.colorStops[1].color})`
                                            : t.options.dotsOptions?.color
                                    }}></div>
                                    <div className="p-2 bg-white dark:bg-slate-900">
                                        <span className="text-xs font-semibold text-slate-700 dark:text-slate-200 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                                            {t.name}
                                        </span>
                                    </div>
                                </button>
                            ))}
                        </div>
                    </ControlSection>
                </div>

                {/* Column 2: Design & Logo */}
                <div className="space-y-8">
                    <ControlSection title="Design" description="Dots, Corners & Colors">
                        <div className="space-y-6">
                            <div className="space-y-4">
                                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Shapes</h4>
                                <Select
                                    label="Dot Pattern"
                                    value={qrOptions.dotsOptions.type}
                                    onChange={(val) => handleNestedOptionChange('dotsOptions', 'type', val as DotType)}
                                    options={DOT_TYPES.map(t => ({ value: t, label: t.charAt(0).toUpperCase() + t.slice(1).replace('-', ' ') }))}
                                />
                                <div className="grid grid-cols-2 gap-3">
                                    <Select
                                        label="Corner Squares"
                                        value={qrOptions.cornersSquareOptions.type}
                                        onChange={(val) => handleNestedOptionChange('cornersSquareOptions', 'type', val as CornerSquareType)}
                                        options={CORNER_SQUARE_TYPES.map(t => ({ value: t, label: t.charAt(0).toUpperCase() + t.slice(1).replace('-', ' ') }))}
                                    />
                                    <Select
                                        label="Corner Dots"
                                        value={qrOptions.cornersDotOptions.type}
                                        onChange={(val) => handleNestedOptionChange('cornersDotOptions', 'type', val as CornerDotType)}
                                        options={CORNER_DOT_TYPES.map(t => ({ value: t, label: t.charAt(0).toUpperCase() + t.slice(1).replace('-', ' ') }))}
                                    />
                                </div>
                            </div>

                            <div className="space-y-4">
                                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Colors</h4>
                                <ColorInput
                                    label="Primary Color"
                                    value={qrOptions.dotsOptions.gradient?.colorStops[0].color || qrOptions.dotsOptions.color}
                                    onChange={c => handleGradientChange('dotsOptions', 0, c)}
                                />
                                <ColorInput
                                    label="Secondary Color"
                                    value={qrOptions.dotsOptions.gradient?.colorStops[1].color || qrOptions.dotsOptions.color}
                                    onChange={c => handleGradientChange('dotsOptions', 1, c)}
                                />
                                <div className="h-px bg-slate-50 dark:bg-slate-800" />
                                <ColorInput
                                    label="Background"
                                    value={qrOptions.backgroundOptions.color}
                                    onChange={c => handleNestedOptionChange('backgroundOptions', 'color', c)}
                                />
                            </div>
                        </div>
                    </ControlSection>

                    <div className="h-px bg-slate-100 dark:bg-slate-800 xl:hidden" />

                    <ControlSection title="Logo" description="Brand integration">
                        <div className="space-y-4">
                            {!qrOptions.image ? (
                                <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-slate-200 dark:border-slate-700 border-dashed rounded-xl cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors group">
                                    <ImageIcon className="w-8 h-8 text-slate-300 group-hover:text-indigo-500 mb-2 transition-colors" />
                                    <span className="text-sm text-slate-500 font-medium">Upload Logo</span>
                                    <input type="file" className="hidden" accept="image/*" onChange={onFileChange} />
                                </label>
                            ) : (
                                <div className="flex items-center justify-between p-3 border border-slate-200 dark:border-slate-700 rounded-xl">
                                    <img src={qrOptions.image} alt="Logo" className="w-10 h-10 object-contain" />
                                    <button onClick={removeLogo} className="text-sm font-medium text-red-500 hover:text-red-600">Remove</button>
                                </div>
                            )}
                            {qrOptions.image && (
                                <div>
                                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 block">Size</label>
                                    <input
                                        type="range"
                                        min="0.1"
                                        max="0.5"
                                        step="0.05"
                                        value={qrOptions.imageOptions.imageSize}
                                        onChange={e => handleNestedOptionChange('imageOptions', 'imageSize', Number(e.target.value))}
                                        className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                                    />
                                </div>
                            )}
                        </div>
                    </ControlSection>
                </div>
            </div>
        </div>
    );

    const PreviewActions = (
        <>
            <button
                onClick={() => onDownload('png')}
                className="flex items-center gap-2 px-5 py-2.5 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 font-semibold rounded-full shadow-lg shadow-slate-200/50 dark:shadow-none hover:bg-slate-50 dark:hover:bg-slate-700 transition-all active:scale-95"
            >
                <span className="text-xs">PNG</span>
            </button>
            <button
                onClick={() => onDownload('svg')}
                className="flex items-center gap-2 px-5 py-2.5 bg-indigo-600 text-white font-semibold rounded-full shadow-lg shadow-indigo-500/30 hover:bg-indigo-700 transition-all hover:scale-105 active:scale-95"
            >
                <DownloadIcon className="w-4 h-4" />
                <span className="text-xs">Export SVG</span>
            </button>
        </>
    );

    return (
        <PremiumLayout
            sidebar={SidebarContent}
            preview={
                <PreviewStage actions={PreviewActions}>
                    <div ref={qrRef} className="w-[300px] h-[300px] sm:w-[400px] sm:h-[400px] lg:w-[450px] lg:h-[450px] rounded-lg overflow-hidden bg-white"></div>
                </PreviewStage>
            }
        />
    );
}