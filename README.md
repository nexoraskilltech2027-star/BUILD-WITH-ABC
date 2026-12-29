# Leak Aftermath

A simple, mobile-first website that tells an ordinary person in India what to do after their personal data leaks. Built with plain HTML, CSS, and JavaScript—no frameworks, no backend, and no database.

## Features
- **Home (`index.html`):** Multi-select "What leaked?" choices (Password, Phone number, Email, Aadhaar, PAN, Bank or card details).
- **Action Plan (`results.html`):** For each selected item, shows what a scammer could do, an urgency-ordered checklist with tick boxes, example scam messages (labelled as examples), and official source links (`NEEDS CHECKING` marks any unverified item).
- **Password Check (`password-check.html`):** Uses the [Pwned Passwords range API](https://haveibeenpwned.com/API/v3#PwnedPasswords). Hashes your password with SHA-1 in your browser, sends only the first 5 characters, and compares the rest locally. Never stores or logs your password.
- **Emergency Help on Every Page:** A sticky **"Money already lost?"** button with one-tap **Call 1930** and **Report at cybercrime.gov.in**.
- **Translation-Ready:** All user-facing text is stored in `content.js` so new languages can be added easily.

## Privacy Promise
This site never asks for your Aadhaar, PAN, card number, OTP, or PIN, and never stores or logs any password you check.

## Files
- `index.html` — Home page
- `results.html` — Action plan & checklist page
- `password-check.html` — Browser-side password leak check
- `style.css` — Mobile-first styles
- `content.js` — All text, checklists, scam examples, and source links
- `app.js` — Page logic and Pwned Passwords API integration
