# Ledgerly, the mock accounting app for the Dex beat

A made-up cloud accounting product, so no vendor branding or terms of service are involved.
Static HTML, state in the browser's localStorage, hostable on GitHub Pages or Netlify as is.
Dex's hosted browser needs a public URL; localhost will not work for the recording or the runs.

Organization: Harbor Kitchen (nonprofit, paid through BillGO, books in Ledgerly, no API connection).
User: Marcus Lee.

Hosted at https://nitindua-decagon.github.io/ledgerly-demo/ (GitHub Pages, repo nitindua-decagon/ledgerly-demo, public).

## No login wall

The root URL redirects to the invoices and the session is always on, so the site opens as Marcus Lee with no sign-in.
Decision Dec 4: skip 1Password for the demo. Dex starts a fresh browser on every run, and a login page would have
needed a vault plus service account. Talk track only: in a real portal, Dex signs in with credentials from a
1Password vault linked to the team, never from the recording or the model's context.

## Flow Dex records (one pass)

1. Open https://nitindua-decagon.github.io/ledgerly-demo/invoices.html
2. Invoices page: type the invoice number in the search box (for example `INV-0218`), click the row.
3. Invoice page: Amount received is pre-filled with the amount due. Set Date paid, leave Paid to as the bank, optionally type a Reference such as `BillGO, Cedar Grove Senior Center, Oct 30`. The ledger always assigns its own payment id; the typed reference is kept as a memo on the payment.
4. Click Add payment. A green banner shows the payment reference, for example `PMT-20419`, and the status flips to Paid.

Inputs for the Dex workflow: `invoice_number`, `amount`, `date_paid`, `reference`. Output to read back: the reference in the banner and the new status.

## Data

Seven invoices, INV-0214 (paid) through INV-0220. INV-0218 for $1,240.00 is the one the demo records.
"Reset data" in the left nav footer restores the seed, so the recording can be re-run.

## Local preview

    cd ~/projects/billgo-demo && python3 -m http.server 8798 --bind 127.0.0.1

then open http://127.0.0.1:8798/ledgerly/
