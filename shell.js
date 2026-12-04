/* Shared nav + topbar for Ledgerly pages. */
(function () {
  const L = window.LEDGERLY, here = location.pathname.split('/').pop() || 'invoices.html';
  const ic = {
    dash: '<svg viewBox="0 0 24 24"><rect x="3" y="3" width="8" height="8" rx="1.5"/><rect x="13" y="3" width="8" height="5" rx="1.5"/><rect x="13" y="10" width="8" height="11" rx="1.5"/><rect x="3" y="13" width="8" height="8" rx="1.5"/></svg>',
    inv: '<svg viewBox="0 0 24 24"><path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M9 13h6M9 17h6"/></svg>',
    bills: '<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18M7 15h3"/></svg>',
    bank: '<svg viewBox="0 0 24 24"><path d="M3 10l9-6 9 6"/><path d="M5 10v8M10 10v8M14 10v8M19 10v8M3 20h18"/></svg>',
    rep: '<svg viewBox="0 0 24 24"><path d="M5 20V10M12 20V4M19 20v-7"/></svg>',
    ppl: '<svg viewBox="0 0 24 24"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.5 3-5.5 6.5-5.5s6.5 2 6.5 5.5"/><circle cx="17" cy="9" r="2.5"/><path d="M16 14.5c3 0 5.5 1.8 5.5 4.5"/></svg>',
  };
  const items = [['Dashboard', '#', ic.dash], ['Invoices', 'invoices.html', ic.inv], ['Bills to pay', '#', ic.bills], ['Bank accounts', '#', ic.bank], ['Reports', '#', ic.rep], ['Contacts', '#', ic.ppl]];
  const nav = document.getElementById('nav');
  if (nav) nav.innerHTML = `<div class="brand"><span class="lg">L</span>Ledgerly</div><div class="org"><b>${L.ORG.name}</b>Nonprofit · FY 2026</div>` +
    items.map(([n, h, s]) => `<a href="${h}" class="${h !== '#' && (here === h || (h === 'invoices.html' && here === 'invoice.html')) ? 'active' : ''}">${s}${n}</a>`).join('') +
    `<div class="foot"><a href="#" id="resetdemo">Reset demo data</a><br>Ledgerly demo · not a real product</div>`;
  const top = document.getElementById('topbar');
  if (top) top.innerHTML = `<div style="font-size:13px;color:var(--muted)">${L.ORG.name}</div><div class="user"><span>${L.ORG.user}</span><span class="av">${L.ORG.user.split(' ').map((w) => w[0]).join('')}</span><a href="#" id="signout" style="font-size:12.5px">Sign out</a></div>`;
  document.getElementById('signout')?.addEventListener('click', (e) => { e.preventDefault(); L.auth.signOut(); location.href = 'index.html'; });
  document.getElementById('resetdemo')?.addEventListener('click', (e) => { e.preventDefault(); L.reset(); location.href = 'invoices.html'; });
})();
