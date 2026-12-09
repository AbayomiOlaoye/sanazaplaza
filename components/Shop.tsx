'use client';

import { useCallback, useMemo, useState } from 'react';
import { SHOP } from '@/lib/config';
import { FASHION, MARKET, SAMPLE_ORDERS } from '@/lib/data';
import type { FashionItem, Order } from '@/lib/types';
import { naira } from '@/lib/util';
import ProductArt, { Shape } from './ProductArt';
import { BuySheet, OfferSheet, PreOrderSheet, ReceiptSheet, ReserveSheet } from './Sheets';

type View = 'fashion' | 'market' | 'mine' | 'owner';
type Sheet =
  | { kind: 'reserve' | 'buy'; id: string; price?: number }
  | { kind: 'offer'; id: string }
  | { kind: 'preorder' }
  | { kind: 'receipt'; index: number };

const TABS: { v: View; label: string }[] = [
  { v: 'fashion', label: 'Fashion' },
  { v: 'market', label: 'Supermarket' },
  { v: 'mine', label: 'My orders' },
  { v: 'owner', label: 'Owner view' },
];

const statusClass = (st: string) =>
  st === 'Declined' ? 'no' : st.startsWith('Counter') || st.startsWith('Receipt') ? 'wait' : '';

export default function Shop() {
  const [view, setView] = useState<View>('fashion');
  const [cat, setCat] = useState('All');
  const [q, setQ] = useState('');
  const [fashion, setFashion] = useState<FashionItem[]>(FASHION);
  const [cart, setCart] = useState<Record<string, number>>({});
  const [orders, setOrders] = useState<Order[]>(SAMPLE_ORDERS);
  const [tries, setTries] = useState<Record<string, number>>({});
  const [sheet, setSheet] = useState<Sheet | null>(null);
  const [sheetKey, setSheetKey] = useState(0);

  const open = (s: Sheet) => { setSheet(s); setSheetKey((k) => k + 1); };
  const close = useCallback(() => setSheet(null), []);
  const addOrder = (o: Order) => setOrders((prev) => [...prev, o]);
  const match = (n: string) => n.toLowerCase().includes(q.toLowerCase());
  const byId = (id: string) => fashion.find((f) => f.id === id)!;

  const cartLines = useMemo(
    () => MARKET.filter((m) => (cart[m.id] ?? 0) > 0).map((item) => ({ item, qty: cart[item.id] })),
    [cart],
  );
  const cartTotal = cartLines.reduce((s, l) => s + l.item.p * l.qty, 0);
  const cartCount = cartLines.reduce((s, l) => s + l.qty, 0);
  const myOrders = orders.filter((o) => !o.demo);

  const onSearch = (v: string) => {
    setQ(v);
    if (view === 'mine' || view === 'owner') setView('fashion');
  };

  return (
    <>
      <header className="top">
        <div className="row1">
          <div className="logo">{SHOP.name}<small>{SHOP.tagline}</small></div>
          <label className="search">
            <input type="search" value={q} onChange={(e) => onSearch(e.target.value)} placeholder="Search bags, sneakers, rice…" aria-label="Search products" />
          </label>
        </div>
        <nav className="tabs" role="tablist">
          {TABS.map((t) => (
            <button key={t.v} role="tab" aria-selected={view === t.v} onClick={() => { setView(t.v); window.scrollTo(0, 0); }}>
              {t.label}{t.v === 'mine' && myOrders.length > 0 ? ` (${myOrders.length})` : ''}
            </button>
          ))}
        </nav>
      </header>
      <p className="note">Demo for Sanaza Global by Mindbyte Technologies. Products, prices and drawings are samples; your own photos and prices go here.</p>

      <main>
        {view === 'fashion' && <FashionView items={fashion} cat={cat} setCat={setCat} q={q} match={match}
          onBuy={(id) => open({ kind: 'buy', id })} onReserve={(id) => open({ kind: 'reserve', id })} onOffer={(id) => open({ kind: 'offer', id })} />}

        {view === 'market' && (
          <>
            <h2 className="sec">Pre-order your foodstuff</h2>
            <p className="sub">Add items, choose a pickup or delivery time, and we pack it before you arrive.</p>
            {MARKET.filter((m) => match(m.n)).length === 0 ? <p className="empty">No items match “{q}”.</p> : (
              <div className="grid">
                {MARKET.filter((m) => match(m.n)).map((m) => (
                  <article className="card" key={m.id}>
                    <ProductArt k={m.k} a={m.a} b={m.b} bg={m.bg} />
                    <div className="body">
                      <h3>{m.n}</h3>
                      <div className="price money">{naira(m.p)}</div>
                      <div className="qty">
                        <button aria-label="Remove one" onClick={() => setCart((c) => ({ ...c, [m.id]: Math.max(0, (c[m.id] ?? 0) - 1) }))}>−</button>
                        <span>{cart[m.id] ?? 0}</span>
                        <button aria-label="Add one" onClick={() => setCart((c) => ({ ...c, [m.id]: (c[m.id] ?? 0) + 1 }))}>+</button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </>
        )}

        {view === 'mine' && (
          <>
            <h2 className="sec">My orders</h2>
            <p className="sub">Show your code at the Sanaza counter to collect.</p>
            {myOrders.length === 0 ? <p className="empty">Nothing yet. Buy, reserve or make an offer to see it here.</p> : (
              <div className="list">
                {myOrders.map((o) => (
                  <div className="item" key={o.code + o.st}>
                    <strong>{o.n}</strong>
                    <span className={`st ${statusClass(o.st)}`}>{o.st}</span>
                    <div className="meta">{o.t} · {o.code} · <span className="money">{naira(o.amt)}</span></div>
                  </div>
                ))}
              </div>
            )}
          </>
        )}

        {view === 'owner' && (
          <OwnerView orders={orders} fashion={fashion}
            onView={(index) => open({ kind: 'receipt', index })}
            onConfirm={(index) => setOrders((prev) => prev.map((o, i) => (i === index ? { ...o, st: 'Paid · confirmed' } : o)))}
            onFloor={(id, v) => setFashion((prev) => prev.map((f) => (f.id === id ? { ...f, fl: Math.min(v || f.fl, f.p) } : f)))}
            onOpen={(id, v) => setFashion((prev) => prev.map((f) => (f.id === id ? { ...f, offer: v } : f)))} />
        )}
      </main>

      {view === 'market' && cartCount > 0 && (
        <div className="cart">
          <div>
            <b className="money">{naira(cartTotal)}</b>
            <div style={{ fontSize: 13, opacity: 0.75 }}>{cartCount} items in your list</div>
          </div>
          <button onClick={() => open({ kind: 'preorder' })}>Pre-order list</button>
        </div>
      )}

      {sheet?.kind === 'reserve' && <ReserveSheet key={sheetKey} item={byId(sheet.id)} price={sheet.price} onClose={close} onOrder={addOrder} />}
      {sheet?.kind === 'buy' && <BuySheet key={sheetKey} item={byId(sheet.id)} price={sheet.price} onClose={close} onOrder={addOrder} />}
      {sheet?.kind === 'offer' && (
        <OfferSheet key={sheetKey} item={byId(sheet.id)} tries={tries[sheet.id] ?? 0}
          onTry={() => setTries((t) => ({ ...t, [sheet.id]: (t[sheet.id] ?? 0) + 1 }))}
          onClose={close} onOrder={addOrder}
          onBuy={(price) => open({ kind: 'buy', id: sheet.id, price })}
          onReserve={(price) => open({ kind: 'reserve', id: sheet.id, price })} />
      )}
      {sheet?.kind === 'preorder' && (
        <PreOrderSheet key={sheetKey} lines={cartLines} onClose={close}
          onOrder={(o) => { addOrder(o); setCart({}); }} />
      )}
      {sheet?.kind === 'receipt' && (
        <ReceiptSheet key={sheetKey} order={orders[sheet.index]} onClose={close}
          onConfirm={() => { setOrders((prev) => prev.map((o, i) => (i === sheet.index ? { ...o, st: 'Paid · confirmed' } : o))); close(); }} />
      )}
    </>
  );
}

/* ---------- Fashion ---------- */

function FashionView({ items, cat, setCat, q, match, onBuy, onReserve, onOffer }: {
  items: FashionItem[]; cat: string; setCat: (c: string) => void; q: string; match: (n: string) => boolean;
  onBuy: (id: string) => void; onReserve: (id: string) => void; onOffer: (id: string) => void;
}) {
  const cats = ['All', ...Array.from(new Set(items.map((x) => x.c)))];
  const list = items.filter((x) => (cat === 'All' || x.c === cat) && match(x.n));
  return (
    <>
      <section className="hero">
        <div>
          <h1>New arrivals, held for you.</h1>
          <p>Buy now by transfer, reserve it, make an offer, or pre-order your foodstuff.</p>
        </div>
        <svg viewBox="0 0 320 200" aria-hidden="true">
          <rect x={0} y={150} width={320} height={50} rx={10} style={{ fill: 'var(--line)' }} />
          <g transform="translate(20,40) scale(1.2)"><Shape k="bag" a="#c2185b" b="#2a1020" /></g>
          <g transform="translate(120,70)"><Shape k="shoe" a="#fff" b="#1b1220" /></g>
          <g transform="translate(210,30) scale(1.2)"><Shape k="dress" a="#7b2cbf" b="#3c0f66" /></g>
          <path d="M232 20l40 0 18 18-40 40-18-18z" fill="#d7f75b" />
          <circle cx={262} cy={34} r={4} fill="#1b1220" />
          <text x={258} y={60} fontFamily="Outfit" fontWeight={800} fontSize={14} fill="#1b1220" transform="rotate(45 258 60)">OFFER</text>
        </svg>
      </section>
      <div className="chips">
        {cats.map((c) => <button key={c} aria-pressed={c === cat} onClick={() => setCat(c)}>{c}</button>)}
      </div>
      {list.length === 0 ? <p className="empty">No items match “{q}”.</p> : (
        <div className="grid">
          {list.map((x) => (
            <article className="card" key={x.id}>
              <ProductArt k={x.k} a={x.a} b={x.b} bg={x.bg}>
                {x.st <= 3 ? <span className="badge low">Only {x.st} left</span> : x.neu ? <span className="badge">New arrival</span> : null}
              </ProductArt>
              <div className="body">
                <h3>{x.n}</h3>
                <div className="price money">{naira(x.p)}</div>
                <div className="meta">{x.sz.length > 1 ? 'Sizes ' + x.sz.join(', ') : x.sz[0]} · {x.offer ? 'Open to offers' : 'Fixed price'}</div>
                <div className="acts">
                  <button className="b1 full" onClick={() => onBuy(x.id)}>Buy now</button>
                  <button className="b2" onClick={() => onReserve(x.id)}>Reserve</button>
                  <button className="b2" onClick={() => onOffer(x.id)} disabled={!x.offer} title={x.offer ? undefined : 'Fixed price item'}>Offer</button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </>
  );
}

/* ---------- Owner ---------- */

function OwnerView({ orders, fashion, onView, onConfirm, onFloor, onOpen }: {
  orders: Order[]; fashion: FashionItem[];
  onView: (i: number) => void; onConfirm: (i: number) => void;
  onFloor: (id: string, v: number) => void; onOpen: (id: string, v: boolean) => void;
}) {
  const reservations = orders.filter((o) => o.t === 'Reservation').length;
  const offers = orders.filter((o) => o.t === 'Offer').length;
  const toConfirm = orders.filter((o) => o.st.startsWith('Receipt')).length;
  const value = orders.filter((o) => o.st !== 'Declined').reduce((s, o) => s + o.amt, 0);
  const rows = orders.map((o, i) => ({ o, i })).reverse();
  return (
    <>
      <h2 className="sec">Owner view</h2>
      <p className="sub">What Sanaza&apos;s staff see. Set the lowest price you will accept; buyers never see it.</p>
      <div className="kpis">
        <div><b>{reservations}</b><span>Reservations</span></div>
        <div><b>{offers}</b><span>Offers</span></div>
        <div><b>{toConfirm}</b><span>Receipts to confirm</span></div>
        <div><b className="money">{naira(value)}</b><span>Value in play</span></div>
      </div>
      <div className="own">
        <h3 style={{ marginBottom: 8 }}>Incoming</h3>
        <table className="stack">
          <thead><tr><th>Buyer</th><th>Item</th><th>Type</th><th className="n">Amount</th><th>Status</th><th>Payment</th></tr></thead>
          <tbody>
            {rows.map(({ o, i }) => (
              <tr key={i}>
                <td data-l="Buyer">{o.who}</td>
                <td data-l="Item">{o.n}</td>
                <td data-l="Type">{o.t}</td>
                <td data-l="Amount" className="n money">{naira(o.amt)}</td>
                <td data-l="Status">{o.st}</td>
                <td data-l="Payment">
                  {o.rc && <button className="b2" onClick={() => onView(i)}>View receipt</button>}
                  {o.rc && o.st.startsWith('Receipt') && <button className="b1" onClick={() => onConfirm(i)}>Confirm</button>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <h3 style={{ margin: '22px 0 8px' }}>Offer floors</h3>
        <table className="stack">
          <thead><tr><th>Item</th><th className="n">Tag price</th><th className="n">Lowest you accept</th><th>Offers</th></tr></thead>
          <tbody>
            {fashion.map((x) => (
              <tr key={x.id}>
                <td data-l="Item">{x.n}</td>
                <td data-l="Tag price" className="n money">{naira(x.p)}</td>
                <td data-l="Lowest" className="n">
                  <input type="number" inputMode="numeric" step={500} defaultValue={x.fl} aria-label={`Lowest price for ${x.n}`}
                    onBlur={(e) => onFloor(x.id, Number(e.target.value))} />
                </td>
                <td data-l="Offers">
                  <label><input type="checkbox" checked={x.offer} onChange={(e) => onOpen(x.id, e.target.checked)} style={{ width: 22, height: 22, verticalAlign: 'middle' }} /> Open</label>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
