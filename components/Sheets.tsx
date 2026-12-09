'use client';

import { useEffect, useRef, useState, type ChangeEvent, type ReactNode } from 'react';
import { SHOP } from '@/lib/config';
import type { FashionItem, MarketItem, Order, Receipt } from '@/lib/types';
import { naira, nextDays, orderCode } from '@/lib/util';

/* ---------- Building blocks ---------- */

export function SheetFrame({ title, onClose, children }: { title: string; onClose: () => void; children: ReactNode }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onClose]);
  return (
    <div className="scrim" role="dialog" aria-modal="true" aria-label={title} onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="sheet">
        <button className="x" onClick={onClose} aria-label="Close">✕</button>
        <h3>{title}</h3>
        {children}
      </div>
    </div>
  );
}

export function Pick({ label, options, value, onChange }: { label: string; options: string[]; value: string; onChange: (v: string) => void }) {
  return (
    <>
      <label className="f">{label}</label>
      <div className="opts" role="group" aria-label={label}>
        {options.map((o) => (
          <button key={o} type="button" aria-pressed={o === value} onClick={() => onChange(o)}>{o}</button>
        ))}
      </div>
    </>
  );
}

function NameField({ value, onChange, placeholder, inputRef }: { value: string; onChange: (v: string) => void; placeholder: string; inputRef?: React.RefObject<HTMLInputElement | null> }) {
  return (
    <>
      <label className="f" htmlFor="nm">Your name and phone</label>
      <input id="nm" ref={inputRef} value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} autoComplete="name" />
    </>
  );
}

export function PayBox({ amount, receipt, onReceipt }: { amount: number; receipt: Receipt | null; onReceipt: (r: Receipt | null) => void }) {
  const [copy, setCopy] = useState('Copy account number');
  const [err, setErr] = useState('');
  const doCopy = async () => {
    try { await navigator.clipboard.writeText(SHOP.bank.number); setCopy('Copied ✓'); }
    catch { setCopy('Copy failed · ' + SHOP.bank.number); }
  };
  const onFile = (e: ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    onReceipt(null); setErr('');
    if (!f) return;
    if (f.size > 8e6) { setErr('That file is over 8 MB. Try a screenshot.'); return; }
    const r = new FileReader();
    r.onload = () => onReceipt({ name: f.name, url: String(r.result), img: f.type.startsWith('image/') });
    r.readAsDataURL(f);
  };
  return (
    <div className="pay">
      <strong>Pay by bank transfer</strong>
      <div className="meta">Transfer exactly this amount, then upload your receipt.</div>
      <div className="acct">
        <span>Amount</span><b className="money">{naira(amount)}</b>
        <span>Bank</span><strong>{SHOP.bank.bank}</strong>
        <span>Account name</span><strong>{SHOP.bank.name}</strong>
        <span>Account no.</span><strong>{SHOP.bank.number}</strong>
      </div>
      <button type="button" className="b2" style={{ marginTop: 12 }} onClick={doCopy}>{copy}</button>
      <label className="f" htmlFor="rc">Upload payment receipt</label>
      <input id="rc" type="file" accept="image/*,application/pdf" onChange={onFile} />
      <div className="pv">
        {err && <div className="msg no">{err}</div>}
        {receipt && (receipt.img
          // eslint-disable-next-line @next/next/no-img-element
          ? <img src={receipt.url} alt="Your receipt" />
          : <div className="msg">Attached: {receipt.name}</div>)}
      </div>
    </div>
  );
}

function Success({ children, code }: { children: ReactNode; code: string }) {
  return <div className="msg ok">{children}<div className="code">{code}</div></div>;
}

/* ---------- Reserve ---------- */

export function ReserveSheet({ item, price, onClose, onOrder }: { item: FashionItem; price?: number; onClose: () => void; onOrder: (o: Order) => void }) {
  const p = price ?? item.p;
  const days = nextDays();
  const holds = ['Free 24h hold', `${naira(SHOP.depositAmount)} deposit, 3-day hold`];
  const [sz, setSz] = useState(item.sz[0]);
  const [col, setCol] = useState(item.col[0]);
  const [day, setDay] = useState(days[0]);
  const [hold, setHold] = useState(holds[0]);
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [done, setDone] = useState<string | null>(null);
  const ref = useRef<HTMLInputElement>(null);

  const submit = () => {
    if (!name.trim()) { setError('Add your name and phone so Sanaza can confirm.'); ref.current?.focus(); return; }
    const code = orderCode(), dep = hold !== holds[0];
    onOrder({ t: 'Reservation', n: `${item.n} · ${sz} · ${col}`, amt: p, code, st: dep ? 'Deposit · held 3 days' : 'Held 24h', who: name.trim() });
    setDone(code);
  };

  return (
    <SheetFrame title={`Reserve ${item.n}`} onClose={onClose}>
      <div className="meta">Held for 24 hours. Pay when you pick up, or pay a deposit to hold it 3 days.</div>
      <Pick label="Size" options={item.sz} value={sz} onChange={setSz} />
      <Pick label="Colour" options={item.col} value={col} onChange={setCol} />
      <Pick label="Pick-up day" options={days} value={day} onChange={setDay} />
      <Pick label="Hold option" options={holds} value={hold} onChange={setHold} />
      <NameField value={name} onChange={setName} placeholder="e.g. Aniekan, 0803 000 0000" inputRef={ref} />
      {!done && <button className="go" onClick={submit}>Reserve for <span className="money">{naira(p)}</span></button>}
      {error && !done && <div className="msg no">{error}</div>}
      {done && <Success code={done}>Reserved for {day}. Show this code at the counter. Sanaza has been notified.</Success>}
    </SheetFrame>
  );
}

/* ---------- Buy now ---------- */

export function BuySheet({ item, price, onClose, onOrder }: { item: FashionItem; price?: number; onClose: () => void; onOrder: (o: Order) => void }) {
  const p = price ?? item.p;
  const hows = ['Pick up in store', `Delivery within Uyo (+${naira(SHOP.deliveryFee)})`];
  const [sz, setSz] = useState(item.sz[0]);
  const [col, setCol] = useState(item.col[0]);
  const [how, setHow] = useState(hows[0]);
  const [name, setName] = useState('');
  const [receipt, setReceipt] = useState<Receipt | null>(null);
  const [error, setError] = useState('');
  const [done, setDone] = useState<string | null>(null);
  const ref = useRef<HTMLInputElement>(null);
  const delivery = how !== hows[0];
  const total = p + (delivery ? SHOP.deliveryFee : 0);

  const submit = () => {
    if (!name.trim()) { setError('Add your name and phone so Sanaza can confirm.'); ref.current?.focus(); return; }
    if (!receipt) { setError('Upload your transfer receipt first.'); return; }
    const code = orderCode();
    onOrder({ t: 'Purchase', n: `${item.n} · ${sz} · ${col}`, amt: total, code, st: 'Receipt sent · awaiting confirmation', who: name.trim(), rc: receipt });
    setDone(code);
  };

  return (
    <SheetFrame title={`Buy ${item.n}`} onClose={onClose}>
      <div className="meta">Pay now by transfer. Collect in store or get it delivered.</div>
      <Pick label="Size" options={item.sz} value={sz} onChange={setSz} />
      <Pick label="Colour" options={item.col} value={col} onChange={setCol} />
      <Pick label="Collect" options={hows} value={how} onChange={setHow} />
      <NameField value={name} onChange={setName} placeholder="e.g. Uduak, 0803 000 0000" inputRef={ref} />
      <PayBox amount={total} receipt={receipt} onReceipt={setReceipt} />
      {!done && <button className="go" onClick={submit}>I have paid · submit receipt</button>}
      {error && !done && <div className="msg no">{error}</div>}
      {done && (
        <Success code={done}>
          Receipt received for <b className="money">{naira(total)}</b>. Sanaza will confirm your payment shortly.{' '}
          {delivery ? 'Delivery will be arranged once payment is confirmed.' : 'Show this code at the counter to collect.'}
        </Success>
      )}
    </SheetFrame>
  );
}

/* ---------- Make an offer ---------- */

type OfferResult =
  | { kind: 'accepted'; price: number; code: string }
  | { kind: 'counter'; price: number }
  | { kind: 'declined'; left: number }
  | { kind: 'info'; text: string };

export function OfferSheet({ item, tries, onTry, onClose, onOrder, onBuy, onReserve }: {
  item: FashionItem; tries: number; onTry: () => void; onClose: () => void;
  onOrder: (o: Order) => void; onBuy: (price: number) => void; onReserve: (price: number) => void;
}) {
  const [sz, setSz] = useState(item.sz[0]);
  const [amt, setAmt] = useState('');
  const [res, setRes] = useState<OfferResult | null>(null);
  const outOfTries = tries >= SHOP.maxOfferTries;

  const send = () => {
    const a = Number(amt);
    if (!a || a < 1000) { setRes({ kind: 'info', text: 'Enter an amount in naira.' }); return; }
    if (a >= item.p) { setRes({ kind: 'info', text: 'That is at or above the tag price. Just buy or reserve it at the tag price.' }); return; }
    onTry();
    const code = orderCode();
    const base = { t: 'Offer' as const, n: `${item.n} · ${sz}`, amt: a, code, who: 'You' };
    if (a >= item.fl) {
      onOrder({ ...base, st: 'Accepted' });
      setRes({ kind: 'accepted', price: a, code });
    } else if (a >= item.fl * 0.9) {
      const cp = Math.ceil(item.fl / 500) * 500;
      onOrder({ ...base, st: 'Countered ' + naira(cp) });
      setRes({ kind: 'counter', price: cp });
    } else {
      onOrder({ ...base, st: 'Declined' });
      setRes({ kind: 'declined', left: SHOP.maxOfferTries - (tries + 1) });
    }
  };

  const canSend = !outOfTries && res?.kind !== 'accepted';

  return (
    <SheetFrame title="Make an offer" onClose={onClose}>
      <div className="meta">{item.n} · tagged <span className="money">{naira(item.p)}</span>. Sanaza replies instantly.</div>
      <Pick label="Size" options={item.sz} value={sz} onChange={setSz} />
      <label className="f" htmlFor="amt">Your offer (₦)</label>
      <input id="amt" type="number" inputMode="numeric" step={500} value={amt} onChange={(e) => setAmt(e.target.value)} placeholder={String(Math.round((item.p * 0.85) / 500) * 500)} />
      {canSend && <button className="go" onClick={send}>Send offer</button>}
      {res?.kind === 'info' && <div className="msg">{res.text}</div>}
      {res?.kind === 'accepted' && (
        <>
          <Success code={res.code}>Offer accepted at <span className="money">{naira(res.price)}</span>! Buy it now or reserve it at your price.</Success>
          <button className="go" onClick={() => onBuy(res.price)}>Buy now at {naira(res.price)}</button>
          <button className="go alt" onClick={() => onReserve(res.price)}>Reserve at {naira(res.price)}</button>
        </>
      )}
      {res?.kind === 'counter' && (
        <>
          <div className="msg">Close! Sanaza can do <b className="money">{naira(res.price)}</b>.</div>
          <button className="go" onClick={() => onBuy(res.price)}>Accept {naira(res.price)} and buy now</button>
          <button className="go alt" onClick={() => onReserve(res.price)}>Accept and reserve</button>
        </>
      )}
      {res?.kind === 'declined' && (
        <div className="msg no">
          {res.left <= 0
            ? 'That is the last try for this item today. You can still buy or reserve it at the tag price.'
            : `Sorry, that is too low for this item. ${res.left} ${res.left === 1 ? 'try' : 'tries'} left.`}
        </div>
      )}
      {outOfTries && !res && <div className="msg no">No offer tries left for this item today. You can still buy or reserve it at the tag price.</div>}
    </SheetFrame>
  );
}

/* ---------- Supermarket pre-order ---------- */

export function PreOrderSheet({ lines, onClose, onOrder }: { lines: { item: MarketItem; qty: number }[]; onClose: () => void; onOrder: (o: Order) => void }) {
  const days = nextDays();
  const hows = ['Pick up in store', `Delivery within Uyo (+${naira(SHOP.deliveryFee)})`];
  const times = ['10–12', '12–3', '3–6'];
  const pays = ['Pay on pickup or delivery', 'Pay now by transfer'];
  const [how, setHow] = useState(hows[0]);
  const [day, setDay] = useState(days[0]);
  const [tm, setTm] = useState(times[0]);
  const [pay, setPay] = useState(pays[0]);
  const [name, setName] = useState('');
  const [receipt, setReceipt] = useState<Receipt | null>(null);
  const [error, setError] = useState('');
  const [done, setDone] = useState<{ code: string; total: number; now: boolean } | null>(null);
  const ref = useRef<HTMLInputElement>(null);

  const subtotal = lines.reduce((s, l) => s + l.item.p * l.qty, 0);
  const delivery = how !== hows[0];
  const total = subtotal + (delivery ? SHOP.deliveryFee : 0);
  const payNow = pay === pays[1];

  const place = () => {
    if (!name.trim()) { setError('Add your name and phone.'); ref.current?.focus(); return; }
    if (payNow && !receipt) { setError('Upload your transfer receipt, or choose pay on pickup.'); return; }
    const code = orderCode();
    onOrder({
      t: 'Pre-order', n: `Supermarket list · ${day} ${tm}`, amt: total, code, who: name.trim(),
      st: payNow ? 'Receipt sent · awaiting confirmation' : delivery ? 'Packing · pay on delivery' : 'Packing · pay on pickup',
      rc: payNow ? receipt : null,
    });
    setDone({ code, total, now: payNow });
  };

  return (
    <SheetFrame title="Your pre-order list" onClose={onClose}>
      <div className="list" style={{ marginTop: 12 }}>
        {lines.map(({ item, qty }) => (
          <div className="item" key={item.id}><span>{qty} × {item.n}</span><span className="money">{naira(item.p * qty)}</span></div>
        ))}
      </div>
      <Pick label="Collect" options={hows} value={how} onChange={setHow} />
      <Pick label="When" options={days} value={day} onChange={setDay} />
      <Pick label="Time" options={times} value={tm} onChange={setTm} />
      <Pick label="Payment" options={pays} value={pay} onChange={(v) => { setPay(v); setReceipt(null); }} />
      {payNow && <PayBox amount={total} receipt={receipt} onReceipt={setReceipt} />}
      <NameField value={name} onChange={setName} placeholder="e.g. Imaobong, 0806 000 0000" inputRef={ref} />
      {!done && <button className="go" onClick={place}>Place pre-order · <span className="money">{naira(total)}</span></button>}
      {error && !done && <div className="msg no">{error}</div>}
      {done && (
        <Success code={done.code}>
          Pre-order placed: <b className="money">{naira(done.total)}</b>. {done.now ? 'Receipt received; Sanaza will confirm your payment. ' : ''}
          Packed and ready {day.toLowerCase()}, {tm}.
        </Success>
      )}
    </SheetFrame>
  );
}

/* ---------- Owner: view receipt ---------- */

export function ReceiptSheet({ order, onClose, onConfirm }: { order: Order; onClose: () => void; onConfirm: () => void }) {
  return (
    <SheetFrame title="Payment receipt" onClose={onClose}>
      <div className="meta">{order.who} · {order.n} · <span className="money">{naira(order.amt)}</span> · {order.code}</div>
      <div className="rcbig">
        {order.rc?.img
          // eslint-disable-next-line @next/next/no-img-element
          ? <img src={order.rc.url} alt="Receipt uploaded by buyer" />
          : <p className="msg">PDF receipt: {order.rc?.name}</p>}
      </div>
      {order.st.startsWith('Receipt') && <button className="go" onClick={onConfirm}>Confirm payment received</button>}
    </SheetFrame>
  );
}
