/* Ledgerly demo data + tiny store. Org: Harbor Kitchen (nonprofit, books in Ledgerly,
   paid through BillGO, no API connection). State persists in localStorage; "Reset data" clears it. */
window.LEDGERLY = (function () {
  const ORG = { name: 'Harbor Kitchen', short: 'Harbor Kitchen', user: 'Marcus Lee', email: 'ap@harborkitchen.org', bank: 'Community First Bank ••7731' };
  const SEED = [
    { id: 'INV-0214', contact: 'Cedar Grove Senior Center', issued: '2026-09-18', due: '2026-10-18', items: [['Weekday meal service, September (210 meals)', 210, 9.5]], paid: [{ date: '2026-10-05', amount: 1995.0, ref: 'PMT-20380', via: 'BillGO card payment' }] },
    { id: 'INV-0215', contact: 'City of Fairview, Parks Dept', issued: '2026-09-25', due: '2026-10-25', items: [['Catering: Harvest Festival volunteer lunch', 1, 1860.0]], paid: [] },
    { id: 'INV-0216', contact: 'Westbrook Unified School District', issued: '2026-09-30', due: '2026-10-30', items: [['After-school snack program, October', 1, 2400.0]], paid: [] },
    { id: 'INV-0217', contact: 'Riverside Baptist Church', issued: '2026-10-02', due: '2026-11-01', items: [['Sunday community dinner supplies', 1, 640.0]], paid: [] },
    { id: 'INV-0218', contact: 'Cedar Grove Senior Center', issued: '2026-10-06', due: '2026-11-05', items: [['Weekday meal service, October (130 meals)', 130, 9.5], ['Delivery surcharge', 1, 5.0]], paid: [] },
    { id: 'INV-0219', contact: 'Fairview Chamber of Commerce', issued: '2026-10-14', due: '2026-11-13', items: [['Mixer catering, 60 guests', 60, 14.0]], paid: [] },
    { id: 'INV-0220', contact: 'Westbrook Unified School District', issued: '2026-10-28', due: '2026-11-27', items: [['After-school snack program, November', 1, 2400.0]], paid: [] },
  ];
  const KEY = 'ledgerly.invoices.v1';
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || null; } catch { return null; } };
  const save = (v) => localStorage.setItem(KEY, JSON.stringify(v));
  let invoices = load() || JSON.parse(JSON.stringify(SEED));
  const total = (inv) => +inv.items.reduce((s, [, q, p]) => s + q * p, 0).toFixed(2);
  const paidAmt = (inv) => +inv.paid.reduce((s, p) => s + p.amount, 0).toFixed(2);
  const due = (inv) => +(total(inv) - paidAmt(inv)).toFixed(2);
  const today = '2026-11-02';
  const status = (inv) => due(inv) <= 0 ? 'paid' : paidAmt(inv) > 0 ? 'partial' : inv.due < today ? 'overdue' : 'open';
  const money = (n) => '$' + Number(n).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const fmt = (d) => new Date(d + 'T00:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  function recordPayment(id, amount, date, ref, account) {
    const inv = invoices.find((i) => i.id === id); if (!inv) throw new Error('No such invoice');
    const n = 20419 + invoices.reduce((s, i) => s + i.paid.length, 0) - 1;  // first live payment is PMT-20419
    const p = { date, amount: +Number(amount).toFixed(2), ref: 'PMT-' + n, memo: (ref || '').trim(), via: account || ORG.bank };  // the ledger always assigns its own payment id; the typed reference is kept as a memo
    inv.paid.push(p); save(invoices); return p;
  }
  function reset() { localStorage.removeItem(KEY); invoices = JSON.parse(JSON.stringify(SEED)); }
  const SESSION = 'ledgerly.session';
  const auth = {
    ok: (email, pw) => email.trim().toLowerCase() === ORG.email && pw === 'harbor-light-2026',
    signIn: () => localStorage.setItem(SESSION, '1'),
    signOut: () => localStorage.removeItem(SESSION),
    signedIn: () => true,  // demo: no login wall, so Dex needs no stored credentials
    require: () => { if (!auth.signedIn()) location.replace('index.html?next=' + encodeURIComponent(location.pathname.split('/').pop() + location.search)); },
  };
  return { ORG, get invoices() { return invoices; }, total, paidAmt, due, status, money, fmt, recordPayment, reset, auth, today };
})();
