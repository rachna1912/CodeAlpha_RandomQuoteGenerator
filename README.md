# ✦ Daily Spark – Random Quote Generator

> **CodeAlpha App Development Internship – Task 2**

A minimal quote app that shows a random quote every time it opens, with a new one at the click of a button.

🔗 **Live demo:** https://YOUR-GITHUB-USERNAME.github.io/CodeAlpha_RandomQuoteGenerator/

![App screenshot](screenshot.png)

## ✨ Features
- Shows a **random quote as soon as the app opens**
- **New Quote** button that never repeats the same quote twice in a row
- Quote text and **author name** displayed clearly in elegant typography
- Filter by category: Motivation, Success, Wisdom, Learning, Tech
- **Copy**, **Share** (native share or WhatsApp) and **Save** favourite quotes
- Saved quotes panel stored with localStorage
- Background colour changes with each quote; fade-in animation
- Keyboard shortcuts: Space or N for a new quote

## 📲 Install it like a real app (PWA)
This is a **Progressive Web App**:
- **Installable** on Android, iPhone and desktop, with its own home-screen icon and full-screen window
- **Works offline**: a service worker saves the app on the device after the first visit
- Built-in **Install** button (Android/Chrome) and **Add to Home Screen** tip (iPhone)

**To install:** open the live demo on your phone → tap **Install** (Android) or **Share → Add to Home Screen** (iPhone).

## 🛠 Tech Stack
- HTML5
- CSS3 (Flexbox, Grid, animations, responsive design)
- JavaScript (ES6)
- localStorage for saving data on the device
- PWA: Web App Manifest + Service Worker (offline support)

## 📁 Project Structure
- `index.html` – layout
- `style.css` – minimal design and animations
- `quotes.js` – the quote collection (easy to add more)
- `script.js` – random selection, favourites, copy/share
- `manifest.json` – app name, icons and colours for installing
- `sw.js` – service worker for offline use
- `pwa.js` – registers the service worker and shows the install button
- `icons/` – app icons

## ▶️ How to Run
1. Download or clone this repository.
2. Open `index.html` in any web browser.

No installation needed. Note: offline mode and the Install button only work when the app is served over **https** (for example the GitHub Pages live demo), not when it's opened as a local file.

## 👩‍💻 Author
**Tanushree Muthukumar** – CodeAlpha App Development Intern
