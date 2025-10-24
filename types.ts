
import type QRCodeStyling from 'qr-code-styling';

export type QrCodeOptions = QRCodeStyling._Options;

export interface Template {
  name: string;
  options: Partial<QrCodeOptions>;
}

export enum Tab {
  Design = 'DESIGN',
  Analytics = 'ANALYTICS',
}

export type DotType = QrCodeOptions['dotsOptions']['type'];
export type CornerSquareType = QrCodeOptions['cornersSquareOptions']['type'];
export type CornerDotType = QrCodeOptions['cornersDotOptions']['type'];
