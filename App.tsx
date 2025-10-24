
import React, { useState, useEffect, useRef, useCallback } from 'react';
// FIX: Import `Tab` as a value, not a type, because it's an enum used at runtime.
import { Tab } from './types';
import type { QrCodeOptions, DotType, CornerSquareType, CornerDotType } from './types';
import { TEMPLATES, DOT_TYPES, CORNER_SQUARE_TYPES, CORNER_DOT_TYPES } from './constants';
import { ChartIcon, CodeIcon, DownloadIcon, ImageIcon, PaintBrushIcon, SparklesIcon, XIcon, ChevronDownIcon } from './components/icons';
// FIX: Import the `Pie` component from 'recharts'.
import { PieChart, Pie, BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer, Cell } from 'recharts';


// This is a global type because qr-code-styling is loaded from a CDN
declare var QRCodeStyling: any;

const AnalyticsPlaceholder: React.FC = () => {
    const data = [
        { name: 'USA', scans: 4000 },
        { name: 'Canada', scans: 3000 },
        { name: 'Mexico', scans: 2000 },
        { name: 'Brazil', scans: 2780 },
        { name: 'Germany', scans: 1890 },
    ];
    const pieData = [
        { name: 'Mobile', value: 400 },
        { name: 'Desktop', value: 150 },
    ];
    const COLORS = ['#0088FE', '#00C49F'];

    return (
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 animate-fade-in">
            <div className="text-center mb-6">
                <h2 className="text-2xl font-bold text-gray-800 dark:text-white">Scan Analytics</h2>
                <p className="text-gray-500 dark:text-gray-400">This is a preview of our premium analytics feature.</p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
                <div>
                    <h3 className="text-lg font-semibold mb-2 text-gray-700 dark:text-gray-300">Scans by Country</h3>
                    <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={data}>
                            <XAxis dataKey="name" stroke="#9ca3af" />
                            <YAxis stroke="#9ca3af" />
                            <Tooltip wrapperClassName="!bg-gray-700 !border-gray-600" contentStyle={{backgroundColor: '#374151', border: 'none', borderRadius: '0.5rem'}} itemStyle={{color: '#e5e7eb'}} labelStyle={{color: '#d1d5db'}} />
                            <Bar dataKey="scans" fill="#4f46e5" radius={[4, 4, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
                <div>
                    <h3 className="text-lg font-semibold mb-2 text-gray-700 dark:text-gray-300">Device Types</h3>
                    <ResponsiveContainer width="100%" height={300}>
                        {/* FIX: Removed redundant nested PieChart component. */}
                        <PieChart>
                            <Pie data={pieData} cx="50%" cy="50%" labelLine={false} outerRadius={100} fill="#8884d8" dataKey="value" label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}>
                                {pieData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                ))}
                            </Pie>
                            <Tooltip wrapperClassName="!bg-gray-700 !border-gray-600" contentStyle={{backgroundColor: '#374151', border: 'none', borderRadius: '0.5rem'}} itemStyle={{color: '#e5e7eb'}} />
                            <Legend />
                        </PieChart>
                    </ResponsiveContainer>
                </div>
            </div>
             <div className="mt-8 text-center bg-indigo-100 dark:bg-indigo-900/30 p-4 rounded-lg">
                <p className="font-semibold text-indigo-800 dark:text-indigo-300">Unlock detailed tracking and real-time analytics by upgrading your plan. (Feature coming soon!)</p>
            </div>
        </div>
    );
};


const Accordion: React.FC<{ title: string; icon: React.ReactNode; children: React.ReactNode }> = ({ title, icon, children }) => {
    const [isOpen, setIsOpen] = useState(true);
    return (
        <div className="border-b border-gray-200 dark:border-gray-700">
            <button onClick={() => setIsOpen(!isOpen)} className="w-full flex justify-between items-center p-4 focus:outline-none">
                <div className="flex items-center space-x-3">
                    <span className="text-indigo-500">{icon}</span>
                    <span className="font-semibold text-gray-700 dark:text-gray-200">{title}</span>
                </div>
                <ChevronDownIcon className={`w-5 h-5 text-gray-500 transform transition-transform ${isOpen ? 'rotate-180' : ''}`} />
            </button>
            {isOpen && <div className="p-4 bg-gray-50 dark:bg-gray-800/50">{children}</div>}
        </div>
    );
};

interface ColorPickerProps {
    id: string;
    label: string;
    value: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}
const ColorPicker: React.FC<ColorPickerProps> = ({ id, label, value, onChange }) => (
    <div>
        <label htmlFor={id} className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{label}</label>
        <div className="relative">
            <input id={id} type="text" value={value} onChange={onChange} className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:ring-indigo-500 focus:border-indigo-500" />
            <input type="color" value={value} onChange={onChange} className="absolute top-1/2 right-2 -translate-y-1/2 w-7 h-7 p-0 border-none rounded cursor-pointer bg-transparent" style={{backgroundColor: value}} />
        </div>
    </div>
);


export default function App() {
    const [qrData, setQrData] = useState<string>('https://gemini.google.com/');
    const [activeTab, setActiveTab] = useState<Tab>(Tab.Design);
    const [qrOptions, setQrOptions] = useState<QrCodeOptions>({
        width: 300,
        height: 300,
        data: 'https://gemini.google.com/',
        image: '',
        margin: 10,
        qrOptions: { typeNumber: 0, mode: 'Byte', errorCorrectionLevel: 'Q' },
        imageOptions: { hideBackgroundDots: true, imageSize: 0.4, margin: 10, crossOrigin: 'anonymous' },
        dotsOptions: { type: 'rounded', color: '#000000', gradient: { type: 'linear', rotation: 0, colorStops: [{ offset: 0, color: '#000000' }, { offset: 1, color: '#000000' }] } },
        backgroundOptions: { color: '#ffffff', gradient: { type: 'linear', rotation: 0, colorStops: [{ offset: 0, color: '#ffffff' }, { offset: 1, color: '#ffffff' }] } },
        cornersSquareOptions: { type: 'extra-rounded', color: '#000000' },
        cornersDotOptions: { type: 'dot', color: '#000000' },
    });
    const [qrCode, setQrCode] = useState<any>(null);
    const qrRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!qrRef.current) return;
        const qrCodeInstance = new QRCodeStyling({
            ...qrOptions,
            data: qrData,
        });
        qrRef.current.innerHTML = '';
        qrCodeInstance.append(qrRef.current);
        setQrCode(qrCodeInstance);
    }, []);

    useEffect(() => {
        if (!qrCode) return;
        qrCode.update({ ...qrOptions, data: qrData });
    }, [qrData, qrOptions, qrCode]);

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
            const gradient = newOptions[optionKey].gradient;
            if (gradient) {
                gradient.colorStops[index].color = color;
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
        qrCode?.download({ name: 'qrcode', extension });
    };

    const isGradientEnabled = qrOptions.dotsOptions.gradient?.colorStops[0].color !== qrOptions.dotsOptions.gradient?.colorStops[1].color;

    return (
        <div className="min-h-screen font-sans text-gray-800 dark:text-gray-200 bg-gray-100 dark:bg-gray-900">
            <header className="bg-white dark:bg-gray-800 shadow-md p-4 flex items-center space-x-3">
                <CodeIcon className="w-8 h-8 text-indigo-600" />
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white">QR Code Studio</h1>
            </header>

            <main className="p-4 lg:p-8">
                <div className="grid lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-1 bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden">
                        <div className="flex border-b border-gray-200 dark:border-gray-700">
                            <button onClick={() => setActiveTab(Tab.Design)} className={`flex-1 p-4 font-semibold text-sm flex items-center justify-center gap-2 transition ${activeTab === Tab.Design ? 'bg-indigo-50 text-indigo-600 dark:bg-indigo-900/50 dark:text-indigo-400 border-b-2 border-indigo-500' : 'text-gray-500 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-700'}`}>
                                <PaintBrushIcon className="w-5 h-5" /> DESIGN
                            </button>
                             <button onClick={() => setActiveTab(Tab.Analytics)} className={`flex-1 p-4 font-semibold text-sm flex items-center justify-center gap-2 transition ${activeTab === Tab.Analytics ? 'bg-indigo-50 text-indigo-600 dark:bg-indigo-900/50 dark:text-indigo-400 border-b-2 border-indigo-500' : 'text-gray-500 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-700'}`}>
                                <ChartIcon className="w-5 h-5" /> ANALYTICS
                            </button>
                        </div>

                        {activeTab === Tab.Design ? (
                            <div className="divide-y divide-gray-200 dark:divide-gray-700">
                                <div className="p-4">
                                     <label htmlFor="qr-data" className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">Your URL or Text</label>
                                     <textarea id="qr-data" value={qrData} onChange={e => setQrData(e.target.value)} className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:ring-indigo-500 focus:border-indigo-500" rows={3}></textarea>
                                </div>
                                <Accordion title="Templates" icon={<SparklesIcon className="w-5 h-5" />}>
                                    <div className="grid grid-cols-3 gap-2">
                                        {TEMPLATES.map(t => (
                                            <button key={t.name} onClick={() => applyTemplate(t.options)} className="border-2 border-gray-200 dark:border-gray-600 rounded-lg p-2 hover:border-indigo-500 dark:hover:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition">
                                                <div className="w-full h-12 bg-gray-200 dark:bg-gray-700 rounded" style={{
                                                  background: t.options.dotsOptions?.gradient ? `linear-gradient(${t.options.dotsOptions.gradient.rotation}deg, ${t.options.dotsOptions.gradient.colorStops[0].color}, ${t.options.dotsOptions.gradient.colorStops[1].color})` : t.options.dotsOptions?.color
                                                }}></div>
                                                <span className="text-xs mt-1 block text-gray-600 dark:text-gray-300">{t.name}</span>
                                            </button>
                                        ))}
                                    </div>
                                </Accordion>

                                <Accordion title="Colors" icon={<PaintBrushIcon className="w-5 h-5" />}>
                                    <div className="space-y-4">
                                        <ColorPicker id="dot-color1" label="Dot Color / Gradient Start" value={qrOptions.dotsOptions.gradient?.colorStops[0].color || '#000000'} onChange={e => handleGradientChange('dotsOptions', 0, e.target.value)} />
                                        <ColorPicker id="dot-color2" label="Gradient End (set same as start for solid)" value={qrOptions.dotsOptions.gradient?.colorStops[1].color || '#000000'} onChange={e => handleGradientChange('dotsOptions', 1, e.target.value)} />
                                        {isGradientEnabled && (
                                            <div>
                                                <label htmlFor="gradient-rotation" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Gradient Rotation</label>
                                                <input type="range" id="gradient-rotation" min="0" max="360" value={qrOptions.dotsOptions.gradient?.rotation || 0} onChange={e => handleNestedOptionChange('dotsOptions', 'gradient', { ...qrOptions.dotsOptions.gradient, rotation: Number(e.target.value) })} className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700"/>
                                            </div>
                                        )}
                                        <ColorPicker id="bg-color" label="Background Color" value={qrOptions.backgroundOptions.color} onChange={e => handleNestedOptionChange('backgroundOptions', 'color', e.target.value)} />
                                    </div>
                                </Accordion>

                                <Accordion title="Shapes" icon={<CodeIcon className="w-5 h-5" />}>
                                     <div className="space-y-4">
                                        <div>
                                            <label htmlFor="dot-type" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Dot Style</label>
                                            <select id="dot-type" value={qrOptions.dotsOptions.type} onChange={e => handleNestedOptionChange('dotsOptions', 'type', e.target.value as DotType)} className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:ring-indigo-500 focus:border-indigo-500">
                                                {DOT_TYPES.map(type => <option key={type} value={type}>{type}</option>)}
                                            </select>
                                        </div>
                                         <div>
                                            <label htmlFor="corner-square-type" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Corner Square Style</label>
                                            <select id="corner-square-type" value={qrOptions.cornersSquareOptions.type} onChange={e => handleNestedOptionChange('cornersSquareOptions', 'type', e.target.value as CornerSquareType)} className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:ring-indigo-500 focus:border-indigo-500">
                                                {CORNER_SQUARE_TYPES.map(type => <option key={type} value={type}>{type}</option>)}
                                            </select>
                                        </div>
                                         <div>
                                            <label htmlFor="corner-dot-type" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Corner Dot Style</label>
                                            <select id="corner-dot-type" value={qrOptions.cornersDotOptions.type} onChange={e => handleNestedOptionChange('cornersDotOptions', 'type', e.target.value as CornerDotType)} className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:ring-indigo-500 focus:border-indigo-500">
                                                {CORNER_DOT_TYPES.map(type => <option key={type} value={type}>{type}</option>)}
                                            </select>
                                        </div>
                                    </div>
                                </Accordion>

                                <Accordion title="Logo" icon={<ImageIcon className="w-5 h-5" />}>
                                    <div className="space-y-4">
                                        <input type="file" accept="image/*" onChange={onFileChange} className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100 dark:file:bg-indigo-900/50 dark:file:text-indigo-300 dark:hover:file:bg-indigo-900" />
                                        {qrOptions.image && (
                                            <div className="flex items-center space-x-4">
                                                <img src={qrOptions.image} alt="logo preview" className="w-12 h-12 rounded object-cover" />
                                                <button onClick={removeLogo} className="p-2 bg-red-100 text-red-600 rounded-full hover:bg-red-200 dark:bg-red-900/50 dark:text-red-300 dark:hover:bg-red-900"><XIcon className="w-4 h-4" /></button>
                                            </div>
                                        )}
                                        <div>
                                            <label htmlFor="logo-size" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Logo Size: {Math.round(qrOptions.imageOptions.imageSize * 100)}%</label>
                                            <input type="range" id="logo-size" min="0.1" max="0.7" step="0.05" value={qrOptions.imageOptions.imageSize} onChange={e => handleNestedOptionChange('imageOptions', 'imageSize', Number(e.target.value))} className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700"/>
                                        </div>
                                        <div>
                                            <label htmlFor="logo-margin" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Logo Margin</label>
                                            <input type="range" id="logo-margin" min="0" max="20" step="1" value={qrOptions.imageOptions.margin} onChange={e => handleNestedOptionChange('imageOptions', 'margin', Number(e.target.value))} className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700"/>
                                        </div>
                                    </div>
                                </Accordion>

                            </div>
                        ) : <AnalyticsPlaceholder />}

                    </div>

                    <div className="lg:col-span-2 flex flex-col items-center justify-center bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 lg:p-12">
                         <div ref={qrRef} className="w-full max-w-sm md:max-w-md lg:max-w-lg aspect-square border-4 border-dashed border-gray-200 dark:border-gray-700 p-4 rounded-xl flex items-center justify-center"></div>
                         <div className="mt-8 flex space-x-4">
                             <button onClick={() => onDownload('png')} className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
                                <DownloadIcon className="w-5 h-5 mr-2" /> PNG
                             </button>
                             <button onClick={() => onDownload('svg')} className="inline-flex items-center px-6 py-3 border border-gray-300 dark:border-gray-600 text-base font-medium rounded-md shadow-sm text-gray-700 bg-white dark:text-gray-200 dark:bg-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
                                <DownloadIcon className="w-5 h-5 mr-2" /> SVG
                             </button>
                         </div>
                    </div>
                </div>
            </main>
        </div>
    );
}