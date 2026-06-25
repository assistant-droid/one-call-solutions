# One Call Solutions — FINAL site (the one to launch)

Specialist positioning + Precision-grade trust depth + self-contained (no external image dependencies). 7 pages, no build step. Upload and go.

## Pages
Now licensed: PA HIC# PA215314 · Eric Bailey · One Call Solutions Roofing and Remodeling LLC

index · roofing · kitchen-bath · services · why-us · gallery · contact

## What makes this version the launch candidate
- Hero leads with the strategy: roofing + kitchen/bath as clickable specialty cards IN the hero
- Each specialty gets a full feature section with scope list and its own CTA (form pre-tagged by service)
- "Everything else" runs as a job-ledger list — full-service captured without diluting the specialist brand
- Job-ticket section headers (01/02/03...) = the design signature
- Trust stack: assurance bar, process, reviews, credentials strip, license lines in footer
- All images are LOCAL placeholders in /img — the site never breaks if a CDN does

## Eric's photo swap (no HTML edits needed)
Replace files in /img keeping the same filenames (jpg is fine — then update the extension in HTML, or just export as .svg-named files; easiest: send me the photos and I'll wire them):
- hero-roof, hero-kb — hero cards (≈900×560)
- feat-roof, feat-kb — big specialty photos (≈1200×880)
- gal-* — gallery shots
- ph-* — page header backgrounds (wide, ≈1600×700)

## Before launch checklist
1. Formspree: create free form at formspree.io → replace YOUR_FORM_ID in contact.html
2. PA HIC number: find-and-replace "PA HIC# — Add Your Number" / "PA HIC# — add number" across all .html
3. Two real reviews into the review cards (index.html)
4. Real photos into /img
5. Confirm the Facebook URL in the footer resolves to their page

## Deploy (HostGator)
cPanel → File Manager → public_html → upload the CONTENTS of this folder (index.html at root, css/ js/ img/ beside it).
