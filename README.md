# Swiffy — Web SWF Player

A fast, 100% client-side Flash (`.swf`) player running in your browser via [Ruffle](https://ruffle.rs/) WebAssembly. Drop any `.swf` file to launch immediately with no plugins or server uploads.

**Live App:** [https://tinyluppa.github.io/swf-web-player/](https://tinyluppa.github.io/swf-web-player/)

## Features

- **Drag & Drop Anywhere**: Drop an `.swf` file on the launcher or directly onto the active player window to switch files.
- **100% Client-Side**: Execution happens locally in WebAssembly; files never leave your device.
- **IndexedDB Library**: Optional auto-save caches opened `.swf` files locally for one-click replay.
- **Player Controls**: Restart, pause/resume, volume & mute, aspect ratio scaling (`Fit`, `Stretch`, `1:1`, `Crop`), PNG screenshots, and fullscreen.
- **SWF Telemetry**: Displays stage dimensions, frame rate (FPS), SWF/ActionScript version, and file size.

## Running Locally

- **Windows**: Double-click `start.bat`
- **Python**: `python server.py`
- **Node.js**: `npm start` (or `node server.js`)

## Keyboard Shortcuts

| Key | Action |
|---|---|
| `F` | Toggle Fullscreen |
| `P` | Pause / Resume |
| `R` | Restart |
| `M` | Mute / Unmute |
| `S` | Capture Screenshot |
| `O` | Open SWF File |
| `L` | Open Saved Library |
| `?` | Toggle Shortcuts |
| `Esc` | Close Modal |

## Project Structure

```
swf-web-player/
├── index.html          # Main application markup
├── assets/
│   └── logo.svg        # Swiffy geometric vector logo
├── css/
│   └── style.css       # Flat studio dark theme & layout
├── js/
│   ├── app.js          # App orchestrator, drag-and-drop, UI events
│   ├── player.js       # Ruffle player wrapper & controls
│   └── db.js           # IndexedDB persistent library storage
├── vendor/
│   └── ruffle/         # Bundled Ruffle WebAssembly assets
├── demo.swf            # Starter Pong demo SWF
├── server.py           # Python static server
├── server.js           # Node.js static server
└── start.bat           # Windows launcher
```
