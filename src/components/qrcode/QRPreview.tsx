import React from 'react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { DownloadIcon } from '../ui/icons';

interface QRPreviewProps {
    qrRef: React.RefObject<HTMLDivElement>;
    onDownload: (extension: 'png' | 'svg') => void;
}

export const QRPreview: React.FC<QRPreviewProps> = ({ qrRef, onDownload }) => {
    return (
        <Card className="sticky top-24 bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl border border-white/20 dark:border-gray-700/50 shadow-2xl shadow-indigo-500/10 transition-all duration-300">
            <div className="flex flex-col items-center justify-center p-2">
                <div className="relative group">
                    <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
                    <div
                        ref={qrRef}
                        className="relative w-full aspect-square bg-white rounded-xl overflow-hidden shadow-sm flex items-center justify-center p-4"
                        style={{ minHeight: '300px' }}
                    ></div>
                </div>

                <div className="mt-8 grid grid-cols-2 gap-4 w-full">
                    <Button
                        onClick={() => onDownload('png')}
                        variant="primary"
                        size="lg"
                        icon={<DownloadIcon className="w-5 h-5" />}
                        fullWidth
                    >
                        PNG
                    </Button>
                    <Button
                        onClick={() => onDownload('svg')}
                        variant="secondary"
                        size="lg"
                        icon={<DownloadIcon className="w-5 h-5" />}
                        fullWidth
                    >
                        SVG
                    </Button>
                </div>
                <p className="mt-4 text-xs text-center text-gray-400 dark:text-gray-500">
                    High resolution output ready for print and digital use.
                </p>
            </div>
        </Card>
    );
};
