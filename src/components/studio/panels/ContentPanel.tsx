
import React from 'react';
import { Card } from '../../ui/Card';
import { Input } from '../../ui/Input';

interface ContentPanelProps {
    qrData: string;
    setQrData: (data: string) => void;
}

export const ContentPanel: React.FC<ContentPanelProps> = ({ qrData, setQrData }) => {
    return (
        <div className="space-y-6 animate-fade-in p-4 lg:p-6 h-full overflow-y-auto custom-scrollbar">
            <div>
                <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600 dark:from-indigo-400 dark:to-purple-400 mb-2">
                    Content
                </h2>
                <p className="text-gray-500 dark:text-gray-400 text-sm mb-6">
                    Enter the URL or text you want to encode in your QR code.
                </p>
            </div>

            <Card className="!p-0 overflow-visible bg-transparent shadow-none border-0 ring-0">
                <Input
                    label="Destination URL"
                    value={qrData}
                    onChange={(e) => setQrData(e.target.value)}
                    placeholder="https://example.com"
                    description="This is where your QR code will link to."
                    className="!bg-white dark:!bg-gray-800 !h-12 !text-base"
                />
            </Card>

            <div className="p-4 bg-indigo-50 dark:bg-indigo-900/20 rounded-xl border border-indigo-100 dark:border-indigo-900/50">
                <h3 className="text-sm font-semibold text-indigo-900 dark:text-indigo-200 mb-1">Pro Tip</h3>
                <p className="text-xs text-indigo-700 dark:text-indigo-300/80">
                    Shorter URLs create simpler QR codes that are easier to scan. Consider using a URL shortener for best results.
                </p>
            </div>
        </div>
    );
};
