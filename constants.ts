
import type { Template, DotType, CornerSquareType, CornerDotType } from './types';

export const TEMPLATES: Template[] = [
  {
    name: "Default",
    options: {
      dotsOptions: { type: 'rounded', color: '#000000' },
      backgroundOptions: { color: '#ffffff' },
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
];

export const DOT_TYPES: DotType[] = ['square', 'dots', 'rounded', 'extra-rounded', 'classy', 'classy-rounded'];
export const CORNER_SQUARE_TYPES: CornerSquareType[] = ['square', 'dot', 'extra-rounded'];
export const CORNER_DOT_TYPES: CornerDotType[] = ['square', 'dot'];
