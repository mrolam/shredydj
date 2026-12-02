# Shredy — ShredyDJ.com

Artist site for **Shredy** (Fredy Salguero), a Los Angeles house / disco / techno DJ. Static HTML/CSS/JS, hosted free on GitHub Pages.

- Repo: https://github.com/mrolam/shredydj
- Domain: shredydj.com (Porkbun). Displayed as **ShredyDJ.com**.
- Bookings route to **mitch@rolams.com** (Rolam Management) via FormSubmit. The first submission may need a one-time email confirmation.
- EPK: `assets/Shredy-EPK.pdf` (exported from a corrected Canva copy, booking contact routes to Rolam; no "resident" claim).

## Content rules
- Only verified facts: ~5 years DJing; house/disco/techno; co-runs Penthouse Boogie; has played House//Minimal LA (never "resident"); bilingual wedding and corporate gigs.
- No invented credits or venues.
- Do not link or mention other Rolam artists' sites.

## Local preview
    python3 -m http.server 8080

## DNS (Porkbun)
- A (apex `@`): 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153
- AAAA (apex `@`): 2606:50c0:8000::153, 2606:50c0:8001::153, 2606:50c0:8002::153, 2606:50c0:8003::153
- CNAME `www` -> mrolam.github.io
- Remove any Porkbun parking/default records. Keep `CNAME` and `.nojekyll`.
