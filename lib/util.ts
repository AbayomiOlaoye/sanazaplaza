export const naira = (n: number) => '₦' + Math.round(n).toLocaleString('en-NG');

export const orderCode = () => 'SNZ-' + (4900 + Math.floor(Math.random() * 5000));

export function nextDays(count = 3): string[] {
  const out: string[] = [];
  const d = new Date();
  for (let i = 0; i < count; i++) {
    const x = new Date(d);
    x.setDate(d.getDate() + i);
    out.push(i === 0 ? 'Today' : i === 1 ? 'Tomorrow' : x.toLocaleDateString('en-NG', { weekday: 'long' }));
  }
  return out;
}
