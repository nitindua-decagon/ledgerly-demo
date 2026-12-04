# Ledgerly, the mock accounting app for the Dex beat

A made-up cloud accounting product, so no vendor branding or terms of service are involved.
Static HTML, state in the browser's localStorage, hostable on GitHub Pages or Netlify as is.
Dex's hosted browser needs a public URL; localhost will not work for the recording or the runs.

Organization: Harbor Light Community Kitchen (nonprofit, paid through BillGO, books in Ledgerly, no API connection).
User: Marcus Lee.

## Sign-in for the recording and the 1Password item

    email     ap@harborlightkitchen.org
    password  harbor-light-2026

Plain username and password, no MFA, which is what Dex supports through a 1Password service account.

## Flow Dex records (one pass, start recording before signing in)

1. Open the site, sign in.
2. Invoices page: type the invoice number in the search box (for example `INV-0218`), click the row.
3. Invoice page: Amount received is pre-filled with the amount due. Set Date paid, leave Paid to as the bank, optionally type a Reference such as `BillGO payout po_003`.
4. Click Add payment. A green banner shows the payment reference, for example `PMT-20419`, and the status flips to Paid.

Inputs for the Dex workflow: `invoice_number`, `amount`, `date_paid`, `reference`. Output to read back: the reference in the banner and the new status.

## Data

Seven invoices, INV-0214 (paid) through INV-0220. INV-0218 for $1,240.00 is the one the demo records.
"Reset demo data" in the left nav footer restores the seed, so the recording can be re-run.

## Local preview

    cd ~/projects/billgo-demo && python3 -m http.server 8798 --bind 127.0.0.1

then open http://127.0.0.1:8798/ledgerly/
