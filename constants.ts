
import type { Template, DotType, CornerSquareType, CornerDotType } from './types';

export const TEMPLATES: Template[] = [
  {
    name: "Default",
    options: {
      dotsOptions: { type: 'rounded', color: '#000000', gradient: undefined },
      backgroundOptions: { color: '#ffffff', gradient: undefined },
      cornersSquareOptions: { type: 'extra-rounded', color: '#000000' },
      cornersDotOptions: { type: 'dot', color: '#000000' },
    },
  },
  {
    name: "Ocean",
    options: {
      dotsOptions: {
        type: 'dots',
        color: '#0077B6',
        gradient: { type: 'linear', rotation: 90, colorStops: [{ offset: 0, color: '#00B4D8' }, { offset: 1, color: '#0077B6' }] },
      },
      backgroundOptions: { color: '#f0f9ff' },
      cornersSquareOptions: { type: 'dot', color: '#0077B6' },
      cornersDotOptions: { type: 'dot', color: '#00B4D8' },
    },
  },
  {
    name: "Sunset",
    options: {
      dotsOptions: {
        type: 'classy-rounded',
        color: '#ff7e5f',
        gradient: { type: 'linear', rotation: 45, colorStops: [{ offset: 0, color: '#ff7e5f' }, { offset: 1, color: '#feb47b' }] },
      },
      backgroundOptions: { color: '#fff5e1' },
      cornersSquareOptions: { type: 'extra-rounded', color: '#ff7e5f' },
      cornersDotOptions: { type: 'dot', color: '#feb47b' },
    },
  },
  {
    name: "Emerald",
    options: {
      dotsOptions: { type: 'extra-rounded', color: '#004D40' },
      backgroundOptions: { color: '#E0F2F1' },
      cornersSquareOptions: { type: 'square', color: '#004D40' },
      cornersDotOptions: { type: 'square', color: '#004D40' },
    },
  },
  {
    name: "Monochrome",
    options: {
      dotsOptions: { type: 'square', color: '#424242' },
      backgroundOptions: { color: '#EEEEEE' },
      cornersSquareOptions: { type: 'square', color: '#424242' },
      cornersDotOptions: { type: 'square', color: '#424242' },
    },
  },
  {
    name: "Neon Cyber",
    options: {
      dotsOptions: {
        type: 'square',
        color: '#f000ff',
        gradient: { type: 'linear', rotation: 135, colorStops: [{ offset: 0, color: '#f000ff' }, { offset: 1, color: '#00ffff' }] },
      },
      backgroundOptions: { color: '#111111' },
      cornersSquareOptions: { type: 'extra-rounded', color: '#00ffff' },
      cornersDotOptions: { type: 'square', color: '#f000ff' },
    },
  },
  {
    name: "Gold Luxury",
    options: {
      dotsOptions: {
        type: 'classy',
        color: '#D4AF37',
        gradient: { type: 'linear', rotation: 45, colorStops: [{ offset: 0, color: '#BF953F' }, { offset: 0.5, color: '#FCF6BA' }, { offset: 1, color: '#AA771C' }] },
      },
      backgroundOptions: { color: '#000000' },
      cornersSquareOptions: { type: 'classy', color: '#D4AF37' },
      cornersDotOptions: { type: 'dot', color: '#FCF6BA' },
    },
  },
  {
    name: "Royal Purple",
    options: {
      dotsOptions: {
        type: 'rounded',
        color: '#9333ea',
        gradient: { type: 'linear', rotation: 0, colorStops: [{ offset: 0, color: '#4f46e5' }, { offset: 1, color: '#9333ea' }] },
      },
      backgroundOptions: { color: '#f3e8ff' },
      cornersSquareOptions: { type: 'extra-rounded', color: '#4f46e5' },
      cornersDotOptions: { type: 'dot', color: '#9333ea' },
    },
  },
  {
    name: "Leafy Eco",
    options: {
      dotsOptions: {
        type: 'classy-rounded',
        color: '#166534',
        gradient: undefined,
      },
      backgroundOptions: { color: '#f0fdf4' },
      cornersSquareOptions: { type: 'extra-rounded', color: '#15803d' },
      cornersDotOptions: { type: 'dot', color: '#22c55e' },
    },
  },
  {
    name: "Fireburst",
    options: {
      dotsOptions: {
        type: 'dots',
        color: '#dc2626',
        gradient: { type: 'radial', rotation: 0, colorStops: [{ offset: 0, color: '#fca5a5' }, { offset: 1, color: '#991b1b' }] },
      },
      backgroundOptions: { color: '#fff1f2' },
      cornersSquareOptions: { type: 'dot', color: '#991b1b' },
      cornersDotOptions: { type: 'dot', color: '#dc2626' },
    },
  },
  {
    name: "Minimalist",
    options: {
      dotsOptions: { type: 'dots', color: '#333333' },
      backgroundOptions: { color: '#ffffff' },
      cornersSquareOptions: { type: 'square', color: '#333333' },
      cornersDotOptions: { type: 'dot', color: '#333333' },
    },
  },
];

export const DOT_TYPES: DotType[] = ['square', 'dots', 'rounded', 'extra-rounded', 'classy', 'classy-rounded'];
export const CORNER_SQUARE_TYPES: CornerSquareType[] = ['square', 'dot', 'extra-rounded'];
export const CORNER_DOT_TYPES: CornerDotType[] = ['square', 'dot'];
