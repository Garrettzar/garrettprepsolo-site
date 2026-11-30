# Cyber Monday launch runbook — 2026-11-30 (Eastern)
Status: Approved for immediate live publication. No payments. First 25 must be manually confirmed.

## Offer
Only the first 25 **eligible requests**, timestamped in Netlify Forms during Nov 29–30 (ET), qualify for the $29.99 first-deck price, plus a 48-hour early ordering window when the deck becomes available. Shipping and taxes extra. No claim of a current price discount. No obligation or charge. No inventory or Christmas delivery guarantee.

## Important limitation — requires manual monitoring
Netlify Forms is not a transactional inventory or reservation system. It **does not automatically enforce the 25-cap** in this implementation. Never tell a submitter they won before verifying that their submission was among the first 25 eligible requests. The page correctly says "request" and promises confirmation by email. Monitor Netlify > Forms > cyber-price-reservation-2026 through Sunday and Monday, remove duplicate/bot entries, count in submission-timestamp order, and **pause/close intake once 25 eligible spots are filled**, by deploying an explicit campaign-closed flag/change. All other requests go on ordinary launch updates if they opted in. Do not show invented "slots left" counts. The JavaScript closes the ordinary form at midnight ET after Monday, but is client-side, so server-side review remains authoritative.

## Launch steps
1. Check Netlify has detected new form `cyber-price-reservation-2026` on the published deploy; test with a clearly labeled test email and delete/exclude test entries from the cap.
2. Verify forms and website on desktop and mobile, including required consent, thank-you message, and live date gating (Nov 29 start / Dec 1 midnight ET end).
3. Merge and deploy to main on owner's November 29 approval, then check published site.
4. Schedule ad for Monday morning, pointing directly to https://garrettprep.com/cyber-monday.html?utm_source=facebook&utm_medium=paid_social&utm_campaign=cyber_monday_founders_2026 ; verify the ad is approved, and spend is capped.
5. Group posts can use `utm_source=facebook&utm_medium=organic_social&utm_campaign=cyber_monday_founders_2026&utm_content=wayne_parents` and similar values.
6. Manually confirm eligible reservations by email as soon as feasible. Honor exactly what was promised even if production costs go up.
7. After campaign, confirm the 25 winners, email status to people who didn't qualify, and keep regular waitlist open.

## Operational warning
The card manufacturer, packaging quote, final unit costs and fulfillment date remain unconfirmed. Do not enable Stripe, accept money, or advertise Christmas arrival without reliable fulfillment capacity.
