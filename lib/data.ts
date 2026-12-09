import type { FashionItem, MarketItem, Order } from './types';

// Sample products: replace with Sanaza's real stock, photos and prices.
export const FASHION: FashionItem[] = [
  { id: 'f1', n: 'Structured tote bag', c: 'Bags', p: 28000, fl: 24000, k: 'bag', a: '#c2185b', b: '#2a1020', bg: '#ffe1ec', sz: ['One size'], col: ['Wine', 'Black', 'Nude'], st: 6, offer: true, neu: true },
  { id: 'f2', n: 'Chunky street sneakers', c: 'Shoes', p: 35000, fl: 31000, k: 'shoe', a: '#ffffff', b: '#1b1220', bg: '#d7f75b', sz: ['40', '41', '42', '43', '44'], col: ['White', 'Black'], st: 9, offer: true, neu: true },
  { id: 'f3', n: 'Baggy wide-leg jeans', c: 'Jeans', p: 18500, fl: 16000, k: 'jeans', a: '#3d6fb6', b: '#1d3a66', bg: '#dfe9fb', sz: ['28', '30', '32', '34', '36'], col: ['Mid blue', 'Light wash'], st: 14, offer: true, neu: false },
  { id: 'f4', n: 'Satin slip dress', c: 'Dresses', p: 22000, fl: 19500, k: 'dress', a: '#7b2cbf', b: '#3c0f66', bg: '#efe0ff', sz: ['S', 'M', 'L', 'XL'], col: ['Purple', 'Emerald', 'Black'], st: 3, offer: false, neu: true },
  { id: 'f5', n: 'Block heel sandals', c: 'Shoes', p: 25000, fl: 21500, k: 'heel', a: '#e0a14a', b: '#5c3a12', bg: '#fff0d6', sz: ['37', '38', '39', '40', '41'], col: ['Gold', 'Black'], st: 5, offer: true, neu: false },
  { id: 'f6', n: 'Oversized linen shirt', c: 'Men', p: 15000, fl: 13000, k: 'shirt', a: '#f1efe6', b: '#7c7563', bg: '#e7e2d2', sz: ['M', 'L', 'XL', 'XXL'], col: ['Off-white', 'Sky'], st: 11, offer: true, neu: false },
  { id: 'f7', n: 'Mini crossbody bag', c: 'Bags', p: 19500, fl: 17000, k: 'cross', a: '#1b1220', b: '#c2185b', bg: '#f3e4ea', sz: ['One size'], col: ['Black', 'Red'], st: 2, offer: false, neu: true },
  { id: 'f8', n: 'Washed denim jacket', c: 'Men', p: 27000, fl: 23500, k: 'jacket', a: '#5a7fa8', b: '#24405e', bg: '#e2ecf6', sz: ['M', 'L', 'XL'], col: ['Washed blue'], st: 4, offer: true, neu: true },
];

export const MARKET: MarketItem[] = [
  { id: 'm1', n: 'Long grain rice, 5kg', p: 12500, k: 'sack', a: '#e9d8b4', b: '#b8202b', bg: '#fbf1dc' },
  { id: 'm2', n: 'Groundnut oil, 3L', p: 9800, k: 'bottle', a: '#f2c230', b: '#2f7d32', bg: '#fff6d1' },
  { id: 'm3', n: 'Spaghetti, 500g', p: 1350, k: 'pack', a: '#1e5fb4', b: '#f2c230', bg: '#e1ecfb' },
  { id: 'm4', n: 'Evaporated milk, tin', p: 1100, k: 'tin', a: '#1e5fb4', b: '#c9ced6', bg: '#e7eef8' },
  { id: 'm5', n: 'Eggs, crate of 30', p: 6500, k: 'eggs', a: '#f4e1c8', b: '#b9a07a', bg: '#f7efe3' },
  { id: 'm6', n: 'Noodles, carton of 40', p: 13000, k: 'pack', a: '#f2c230', b: '#c62828', bg: '#fff4d0' },
  { id: 'm7', n: 'Detergent, 900g', p: 3200, k: 'pack', a: '#00897b', b: '#ffffff', bg: '#dbf3ef' },
  { id: 'm8', n: 'Table water, pack of 12', p: 2500, k: 'water', a: '#7cc4f0', b: '#1565c0', bg: '#e3f3fd' },
];

export const SAMPLE_ORDERS: Order[] = [
  { t: 'Reservation', n: 'Chunky street sneakers · 42 · White', amt: 35000, code: 'SNZ-4821', st: 'Held 24h', who: 'Ekemini, Eket', demo: true },
  { t: 'Offer', n: 'Baggy wide-leg jeans · 32', amt: 16500, code: 'SNZ-4835', st: 'Accepted', who: 'Blessing, Uyo', demo: true },
];
