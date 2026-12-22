# KadaiClick App (Android PWA)

Installable Android-first PWA for shop owners to request a free website demo. English by default.

## Features
- Home, Work, Plans, Orders, Help and More tabs
- Free-demo request form with validation
- Login UI (Google / WhatsApp code / email / guest) — Firebase not yet connected, config is an empty placeholder
- Order tracking timeline, payment-link UI, reviews with admin approval
- Notifications centre, referral codes, coupons, chat-support UI
- Admin panel (`admin.html`) — local-preview data only
- Offline support via service worker, installable manifest

## Tech
HTML, CSS, vanilla JavaScript, PWA (manifest + service worker). No build step.

## Run locally
```bash
python3 -m http.server 8000
```
Then open http://localhost:8000

## Notes
Preview build: data is stored on-device (localStorage). Real Google login, push notifications and payments need Firebase/payment-gateway setup and owner approval. SAMPLE-labelled data is test data only.

## Author
Venuprasanth Suresh — B.Tech Information Technology, Rathinam Technical Campus, Coimbatore.
