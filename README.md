# Valentine's Week - Digital Calendar

A romantic, interactive web application celebrating Valentine's week.

## Features
- **Time-Locked Content**: Tiles unlock based on the real date (Feb 7 - Feb 14).
- **Interactive Experiences**:
  - 🌹 Bouquet Builder (Drag & Drop)
  - 💍 Propose Day (Cheeky Yes/No Button)
  - 🍫 Chocolate Unwrap
  - 🧸 Teddy Hugs
  - 🤞 Promise Signatures (Canvas)
  - 🤗 Hug Meter
  - 💋 Scratch Card Reveal
  - ❤️ Love Gallery
- **Etherial Aesthetic**: Glassmorphism, animations, and custom cursor.

## Setup & Run
1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
3. Open http://localhost:5173 to view the app.

## Testing
By default, the app uses your system time. To unlock all days for testing:
1. Open `src/main.js`.
2. Uncomment the line: `const now = new Date('2026-02-14T12:00:00');`.
3. Save and the app will unlock all days.
