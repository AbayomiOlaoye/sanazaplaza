export type ArtKind =
  | 'bag' | 'cross' | 'shoe' | 'heel' | 'jeans' | 'dress' | 'shirt' | 'jacket'
  | 'sack' | 'bottle' | 'tin' | 'pack' | 'eggs' | 'water';

export type Art = { k: ArtKind; a: string; b: string; bg: string };

export type FashionItem = Art & {
  id: string;
  n: string;          // name
  c: string;          // category
  p: number;          // tag price (₦)
  fl: number;         // hidden lowest acceptable offer (₦)
  sz: string[];
  col: string[];
  st: number;         // units in stock
  offer: boolean;     // open to offers
  neu: boolean;       // new arrival
};

export type MarketItem = Art & { id: string; n: string; p: number };

export type Receipt = { name: string; url: string; img: boolean };

export type OrderType = 'Reservation' | 'Offer' | 'Purchase' | 'Pre-order';

export type Order = {
  t: OrderType;
  n: string;
  amt: number;
  code: string;
  st: string;
  who: string;
  rc?: Receipt | null;
  demo?: boolean;     // sample order shown only in Owner view
};
