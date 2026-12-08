# Kosh

Shivansh's money app: jars and a weekly spending pace, live Indian market prices and news, finance lessons from zero, and practice trading.

This repo holds only the app's code, served by GitHub Pages at https://xfluffysnowfox.github.io/kosh/.
No personal data lives here: money logs, trades and settings sit in the private `kosh-data` repo, which the app reads and writes with a token stored on the phone. Kosh never reads bank SMS or statements and never connects to a broker.

Files: `index.html` (layout and styles), `app.js` (the app), `content.js` (lessons, word list, calendar, charge rates), `sw.js` (offline, auto-update, alerts), `manifest.webmanifest`, icons, fonts (Chakra Petch, OFL).
