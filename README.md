# Spotify Web Player UI Clone — Frontend Internship Challenge

A professional, pixel-perfect, and fully responsive Spotify Web Player UI clone designed specifically for the **InternSpark Frontend Developer Internship — Task 4: UI Clone Challenge**.

This application is a visual reproduction of a modern music streaming desktop and mobile experience. It implements core layout grids, interactive player elements, live search filtering, responsive layout changes, keyboard hotkeys, and an offline-ready Web Audio synthesizer engine.

---

## 🚀 Live Demo & Links
- **GitHub Repository**: [https://github.com/username/spotify-ui-clone](https://github.com/username/spotify-ui-clone) *(Placeholder)*
- **Live Demo Link**: [https://username.github.io/spotify-ui-clone](https://username.github.io/spotify-ui-clone) *(Placeholder)*

---

## 🛠️ Tech Stack & Technologies Used

- **HTML5**: Semantic components (`<aside>`, `<header>`, `<main>`, `<footer>`, `<nav>`) for accessibility and structure.
- **CSS3**: Layout design powered by CSS Grid and Flexbox. Custom properties (variables), transitions, glassmorphic styling, and media query adaptions.
- **Bootstrap 5 (via CDN)**: Grid systems and utility styling helper classes.
- **Bootstrap Icons (via CDN)**: High-fidelity font icons for player, search, and navigation controls.
- **JavaScript ES6+**: State management, DOM controllers, event mapping, search algorithms, keyboard handlers, and local state persistence.
- **Web Audio API**: Real-time synthesizer engine fallback guaranteeing offline audio feedback under any network conditions.

---

## 🎨 Design & Aesthetic Features

- **Dark Music-App Palette**: Formulated using dark color variables (`#0c0c0e`, `#121216`, `#18181c`) contrasted with official Spotify Green accents (`#1db954`, `#1ed760`).
- **Dynamic Ambient Overlay**: The background of the hero container shifts colors dynamically using CSS variables to blend with the album cover of the playing track.
- **Glassmorphism Panels**: The header and the bottom player bar utilize backdrop blur settings (`backdrop-filter: blur(16px)`) with translucent gradients.
- **Hover Micro-Animations**:
  - Cards scale up (`translateY(-5px)`) and increase glow shadows.
  - Floating green Play buttons fade in and translate upward on hover.
  - Sidebar links increase contrast and trigger left-border tabs.

---

## ⚡ Functional JavaScript Interactions

1. **Audio Controller System**:
   - Toggles play/pause states globally.
   - Highlights the currently active row in the playlist with equalizer waves and matching colors.
   - Restores volume and track choice across page reloads using browser local storage.
2. **Interactive Progress Bar**:
   - Updates timers and fills the seek slider green dynamically.
   - Allows users to drag or click the slider to seek to different parts of the song.
3. **Volume and Mute Toggle**:
   - Seamlessly increases/decreases volume.
   - Muting toggles custom volume icons and remembers preceding volume levels.
4. **Real-time Search Filter**:
   - Instantly filters hero albums, quick grids, and list rows as the user types.
   - Renders a custom "No results found" warning panel when no query matches.
5. **Procedural Synthesizer Fallback**:
   - Operates a procedural beat generator using oscillators (`sawtooth`, `triangle`, `sine`, `square`) in Web Audio API.
   - Automatically kicks in if the online SoundHelix streams fail or if the user is offline, generating a unique melody for each song genre (Techno, Synthwave, Lo-Fi, Ambient, Acoustic).
6. **Accessibility Keyboard Shortcuts**:
   - `Space`: Toggle playback.
   - `ArrowLeft` / `ArrowRight`: Rewind or fast-forward 5 seconds.
   - `ArrowUp` / `ArrowDown`: Adjust volume by 5%.
   - `M`: Toggle mute/unmute.
   - `N` / `P`: Play next / previous song.

---

## 📱 Responsive Layout Adaptation

The interface adjusts to the following viewport widths:

### 1. Desktop (> 1024px)
- Full 3-panel UI grid (Sidebar: 260px, scrollable Content: 1fr, bottom Player Bar: fixed).
- Quick Access shows a 3-column grid, and albums display in 4-6 columns.
- Player displays full controls (song metadata, play, timeline seeker, volume slider, queue, and device utilities).

### 2. Tablet (768px - 1023px)
- Sidebar collapses into a compact navigation strip showing icon buttons only.
- Playlist names and descriptions are hidden.
- Quick Access shifts to a 2-column layout, and standard card grids adjust to 3 columns.
- Table layout hides less critical meta fields (e.g. release dates).

### 3. Mobile (< 768px)
- Left sidebar is completely hidden.
- Bottom Navigation Menu becomes active, providing touch-friendly access to Home, Search, and Library.
- Large Hero Banner collapses into a single-column layout centered on mobile screens.
- Player bar simplifies: hides progress slider and volume/utility buttons to prevent overlaps. The play/pause button scales up for touch interactions.
- Horizontal scrollbars are prevented, and padding guarantees no elements touch the display edge.

---

## 📂 Project Directory Structure

```
spotify-ui-clone/
├── index.html
├── style.css
├── script.js
├── README.md
└── assets/
    ├── images/
    └── audio/
```

---

## 💻 How to Run Locally

Since this is a lightweight, frontend-only project, it requires no installation:

1. Clone or download the repository:
   ```bash
   git clone https://github.com/username/spotify-ui-clone.git
   ```
2. Navigate into the folder:
   ```bash
   cd spotify-ui-clone
   ```
3. Open `index.html` in any web browser directly, or run a local development server:
   - Python:
     ```bash
     python -m http.server 8000
     ```
   - Live Server extension in VS Code.
   - Node.js `npx http-server` or `npm install -g serve`:
     ```bash
     npx serve .
     ```
4. Access the player at `http://localhost:8000` (or the port specified by your tool).

---

## 🖼️ User Interface Mockups

*(Add screenshots here showing layout on Desktop, Tablet, and Mobile views)*

---

*This Spotify Web Player UI Clone was built as part of the InternSpark Frontend Developer Internship Program, demonstrating proficiency in semantic HTML5, styling design systems, and responsive Web applications.*
