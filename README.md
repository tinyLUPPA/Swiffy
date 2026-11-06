# ⚡ Flash Arcade - Web SWF Player

A modern, fast, and 100% private web-based Flash (.SWF) game and animation player. Drop any `.swf` file directly into your browser and start playing immediately without Flash plugins or browser extensions.

🎮 **Live Web App:** [https://tinyluppa.github.io/swf-web-player/](https://tinyluppa.github.io/swf-web-player/)

Powered by [Ruffle](https://ruffle.rs/), the high-performance Flash Player emulator written in Rust and compiled to WebAssembly.

---

## ✨ Features

- **Drag & Drop Anywhere**: Drop any `.swf` file on the landing hero dropzone or anywhere on screen during gameplay to switch games instantly.
- **100% Client-Side & Private**: Your files are executed purely in your browser's WebAssembly sandbox. Nothing is ever uploaded to a remote server.
- **Built-in Game Library**: Uploaded games can be automatically saved to your browser's persistent local storage (`IndexedDB`) with 1-click relaunch.
- **Full Player Toolbar**:
  - 🔄 **Restart**: Reload the current game from memory instantly.
  - ⏯️ **Play / Pause**: Pause or resume gameplay anytime.
  - 🔊 **Volume & Mute**: Smooth volume control and quick mute toggle.
  - 📐 **Aspect Ratio Modes**: Fit (Show All), Stretch (Exact Fit), Pixel-Perfect (1:1), and Crop (No Border).
  - 📷 **Screenshot Capture**: Download high-resolution PNG captures of any frame.
  - ⛶ **Fullscreen**: Fullscreen gaming experience with keyboard shortcut support.
- **Metadata Inspection**: Automatically displays game resolution, frame rate (FPS), Flash version, and file size.
- **Offline Ready**: Includes local Ruffle WebAssembly assets and a CDN fallback.

---

## 🚀 How to Run

### Option 1: Quick Launch (Windows)
Double-click `start.bat`. It will start the local HTTP server and automatically launch your default browser to `http://localhost:8080`.

### Option 2: Python (Any OS)
Open your terminal in this folder and run:
```bash
python server.py
```

### Option 3: Node.js (Any OS)
Open your terminal in this folder and run:
```bash
npm start
# or
node server.js
```

---

## ⌨️ Keyboard Shortcuts

| Key | Action |
|---|---|
| <kbd>F</kbd> or <kbd>F11</kbd> | Toggle Fullscreen |
| <kbd>Space</kbd> | Pause / Resume Game |
| <kbd>R</kbd> | Restart Current Game |
| <kbd>M</kbd> | Toggle Mute |
| <kbd>S</kbd> | Save Screenshot (PNG) |
| <kbd>O</kbd> | Open / Upload new `.swf` |
| <kbd>L</kbd> | Open Game Library |
| <kbd>?</kbd> | Open Shortcuts Cheatsheet |
| <kbd>Esc</kbd> | Close Modal / Exit Fullscreen |

---

## 📁 Project Structure

```
swf-web-player/
├── index.html          # Main web application interface
├── css/
│   └── style.css       # Dark arcade aesthetic, responsive styling
├── js/
│   ├── app.js          # App orchestrator, drag-and-drop, UI events
│   ├── player.js       # Ruffle player wrapper, controls, and screenshots
│   └── db.js           # IndexedDB persistent storage for games
├── vendor/
│   └── ruffle/         # Bundled Ruffle WebAssembly emulator files
├── demo.swf            # Starter demo animation
├── server.py           # Python HTTP server with auto browser launch
├── server.js           # Node.js HTTP server with auto browser launch
├── start.bat           # Windows 1-click startup script
└── package.json        # Project metadata & npm scripts
```
