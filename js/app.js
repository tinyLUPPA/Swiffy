/**
 * Main Application Orchestrator for Swiffy (Web SWF Player)
 */

// Embedded Pong SWF binary (Base64) for instant, zero-latency local playback
const PONG_DEMO_B64 = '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';

function base64ToArrayBuffer(base64) {
  const binaryString = window.atob(base64);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes.buffer;
}

document.addEventListener('DOMContentLoaded', () => {
  // Elements
  const viewLobby = document.getElementById('view-lobby');
  const viewPlayer = document.getElementById('view-player');
  const dropzone = document.getElementById('dropzone');
  const fileInput = document.getElementById('file-input');
  const dragOverlay = document.getElementById('drag-overlay');
  const playerContainer = document.getElementById('player-container');
  const stageViewport = document.getElementById('stage-viewport');

  // Header buttons
  const btnHome = document.getElementById('btn-home');
  const btnUploadNav = document.getElementById('btn-upload-nav');
  const btnLibrary = document.getElementById('btn-library');
  const btnShortcuts = document.getElementById('btn-shortcuts');
  const btnSettings = document.getElementById('btn-settings');
  const libraryCountBadge = document.getElementById('library-count-badge');

  // Lobby actions
  const btnBrowseFile = document.getElementById('btn-browse-file');
  const btnDemoFile = document.getElementById('btn-demo-file');
  const lobbyRecentSection = document.getElementById('lobby-recent-section');
  const lobbyGamesGrid = document.getElementById('lobby-games-grid');
  const btnClearLibrary = document.getElementById('btn-clear-library');

  // Player controls
  const activeGameTitle = document.getElementById('active-game-title');
  const btnBackLobby = document.getElementById('btn-back-lobby');
  const ctrlRestart = document.getElementById('ctrl-restart');
  const ctrlPlayPause = document.getElementById('ctrl-playpause');
  const labelPlayPause = document.getElementById('label-playpause');
  const iconPause = document.getElementById('icon-pause');
  const iconPlay = document.getElementById('icon-play');
  const ctrlMute = document.getElementById('ctrl-mute');
  const iconVolumeOn = document.getElementById('icon-volume-on');
  const iconVolumeMuted = document.getElementById('icon-volume-muted');
  const ctrlVolumeSlider = document.getElementById('ctrl-volume-slider');
  const ctrlScaleMode = document.getElementById('ctrl-scale-mode');
  const ctrlScreenshot = document.getElementById('ctrl-screenshot');
  const ctrlFullscreen = document.getElementById('ctrl-fullscreen');
  const ctrlOpenNew = document.getElementById('ctrl-open-new');

  // Metadata pills
  const metaResolution = document.getElementById('meta-resolution');
  const metaFps = document.getElementById('meta-fps');
  const metaVersion = document.getElementById('meta-version');
  const metaSize = document.getElementById('meta-size');

  // Modals
  const modalLibrary = document.getElementById('modal-library');
  const btnCloseLibrary = document.getElementById('btn-close-library');
  const btnModalCloseLibraryAction = document.getElementById('btn-modal-close-library-action');
  const btnModalClearLibrary = document.getElementById('btn-modal-clear-library');
  const modalGamesGrid = document.getElementById('modal-games-grid');

  const modalShortcuts = document.getElementById('modal-shortcuts');
  const btnCloseShortcuts = document.getElementById('btn-close-shortcuts');
  const btnShortcutsCloseAction = document.getElementById('btn-shortcuts-close-action');

  const modalSettings = document.getElementById('modal-settings');
  const btnCloseSettings = document.getElementById('btn-close-settings');
  const btnSettingsCloseAction = document.getElementById('btn-settings-close-action');
  const settingAutosave = document.getElementById('setting-autosave');
  const settingDefaultScale = document.getElementById('setting-default-scale');
  const settingSoundFx = document.getElementById('setting-soundfx');

  const toastContainer = document.getElementById('toast-container');
  const swiffyLoader = document.getElementById('swiffy-loader');
  const loaderTitle = document.getElementById('loader-title');
  const loaderStatus = document.getElementById('loader-status');

  // Application Settings State
  const settings = {
    autosave: localStorage.getItem('swf_autosave') !== 'false',
    defaultScale: localStorage.getItem('swf_default_scale') || 'showAll',
    soundFx: localStorage.getItem('swf_soundfx') !== 'false'
  };

  // Sync settings UI
  settingAutosave.checked = settings.autosave;
  settingDefaultScale.value = settings.defaultScale;
  settingSoundFx.checked = settings.soundFx;
  ctrlScaleMode.value = settings.defaultScale;

  // Active View Tracker
  let currentView = 'lobby';

  // Audio synthesizer for retro UI sounds
  let audioCtx = null;
  function playUiSound(type = 'click') {
    if (!settings.soundFx) return;
    try {
      if (!audioCtx) {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      }
      if (audioCtx.state === 'suspended') {
        audioCtx.resume();
      }
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.connect(gain);
      gain.connect(audioCtx.destination);

      const now = audioCtx.currentTime;
      if (type === 'click') {
        osc.frequency.setValueAtTime(600, now);
        osc.frequency.exponentialRampToValueAtTime(880, now + 0.05);
        gain.gain.setValueAtTime(0.08, now);
        gain.gain.linearRampToValueAtTime(0.001, now + 0.05);
        osc.start(now);
        osc.stop(now + 0.05);
      } else if (type === 'launch') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(220, now);
        osc.frequency.exponentialRampToValueAtTime(780, now + 0.2);
        gain.gain.setValueAtTime(0.12, now);
        gain.gain.linearRampToValueAtTime(0.001, now + 0.25);
        osc.start(now);
        osc.stop(now + 0.25);
      }
    } catch (e) {
      // AudioContext unavailable or blocked
    }
  }

  // Toast Notification System
  function showToast(message, type = 'info') {
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    
    let iconSvg = '';
    if (type === 'success') {
      iconSvg = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#22c55e" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>';
    } else if (type === 'error') {
      iconSvg = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#ef4444" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>';
    } else {
      iconSvg = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>';
    }

    toast.innerHTML = iconSvg;
    const textEl = document.createElement('span');
    textEl.textContent = message;
    toast.appendChild(textEl);
    toastContainer.appendChild(toast);

    setTimeout(() => {
      toast.classList.add('toast-leaving');
      setTimeout(() => toast.remove(), 160);
    }, 3200);
  }

  // View Switching
  function switchView(viewName) {
    playUiSound('click');
    currentView = viewName;
    if (viewName === 'player') {
      viewLobby.classList.remove('active');
      viewPlayer.classList.add('active');
    } else {
      viewPlayer.classList.remove('active');
      viewLobby.classList.add('active');
      refreshLibrary();
    }
  }

  // Initialize Player Manager callbacks
  window.swfPlayer.init(playerContainer, {
    onStateChange: (state) => {
      // Update Play / Pause UI
      if (state.isPlaying) {
        iconPause.style.display = 'block';
        iconPlay.style.display = 'none';
        labelPlayPause.textContent = 'Pause';
      } else {
        iconPause.style.display = 'none';
        iconPlay.style.display = 'block';
        labelPlayPause.textContent = 'Play';
      }

      // Update Mute UI
      if (state.isMuted || state.volume === 0) {
        iconVolumeOn.style.display = 'none';
        iconVolumeMuted.style.display = 'block';
      } else {
        iconVolumeOn.style.display = 'block';
        iconVolumeMuted.style.display = 'none';
      }

      ctrlVolumeSlider.value = state.isMuted ? 0 : state.volume;
    },
    onMetadata: (meta) => {
      if (!meta) return;
      if (meta.width && meta.height) {
        metaResolution.textContent = `${meta.width} × ${meta.height}`;
        metaResolution.style.display = 'inline-block';
      }
      if (meta.frameRate) {
        metaFps.textContent = `${Math.round(meta.frameRate)} FPS`;
        metaFps.style.display = 'inline-block';
      }
      if (meta.swfVersion) {
        const asType = meta.isActionScript3 ? 'AS3' : 'AS2';
        metaVersion.textContent = `v${meta.swfVersion} (${asType})`;
        metaVersion.style.display = 'inline-block';
      }
    }
  });

  function showLoader(title, statusText = 'Reading SWF…') {
    loaderTitle.textContent = title || 'Swiffy';
    loaderStatus.textContent = statusText;
    swiffyLoader.setAttribute('aria-hidden', 'false');
    swiffyLoader.classList.add('active');
  }

  function updateLoaderStatus(statusText) {
    loaderStatus.textContent = statusText;
  }

  function hideLoader() {
    swiffyLoader.classList.remove('active');
    swiffyLoader.setAttribute('aria-hidden', 'true');
  }

  function formatFileSize(bytes) {
    if (bytes >= 1024 * 1024) {
      return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
    }
    return `${Math.max(1, (bytes / 1024)).toFixed(1)} KB`;
  }

  async function launchWithLoader({ title, loadRecord, successMessage, onAfterLoad }) {
    closeAllModals();
    activeGameTitle.textContent = title;
    metaResolution.textContent = '-- × --';
    metaFps.textContent = '-- FPS';
    metaVersion.textContent = 'SWF';
    metaSize.textContent = '-- KB';

    showLoader(title, 'Reading SWF…');

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const minDelay = prefersReducedMotion ? Promise.resolve() : new Promise((resolve) => setTimeout(resolve, 450));

    try {
      const { buffer, size } = await loadRecord();
      metaSize.textContent = formatFileSize(size ?? buffer.byteLength);

      updateLoaderStatus('Initializing Ruffle…');
      window.swfPlayer.scaleMode = settings.defaultScale;
      ctrlScaleMode.value = settings.defaultScale;

      await Promise.all([
        window.swfPlayer.loadSWF(buffer, title),
        minDelay
      ]);

      playUiSound('launch');
      switchView('player');
      hideLoader();

      if (successMessage) {
        showToast(successMessage, 'success');
      }

      if (onAfterLoad) {
        await onAfterLoad(buffer);
      }
    } catch (err) {
      hideLoader();
      throw err;
    }
  }

  // Load SWF File Logic
  async function handleFile(file) {
    if (!file) return;

    if (!file.name.toLowerCase().endsWith('.swf')) {
      showToast('Please upload a valid .SWF file', 'error');
      return;
    }

    const cleanTitle = file.name.replace(/\.swf$/i, '').replace(/[_-]/g, ' ');

    try {
      await launchWithLoader({
        title: cleanTitle,
        loadRecord: async () => ({
          buffer: await file.arrayBuffer(),
          size: file.size
        }),
        successMessage: `Now playing: ${cleanTitle}`,
        onAfterLoad: async (buffer) => {
          if (settings.autosave) {
            await window.gameDB.saveGame({
              name: cleanTitle,
              size: file.size,
              data: buffer
            });
            refreshLibrary();
          }
        }
      });
    } catch (err) {
      console.error('Failed to run SWF file:', err);
      showToast(`Error launching game: ${err.message || 'Unknown error'}`, 'error');
    }
  }

  // Load Demo File Logic
  async function loadDemo() {
    try {
      await launchWithLoader({
        title: 'Pong Classic',
        loadRecord: async () => {
          let buffer = null;
          if (typeof PONG_DEMO_B64 !== 'undefined' && PONG_DEMO_B64) {
            buffer = base64ToArrayBuffer(PONG_DEMO_B64);
          } else {
            const response = await fetch('demo.swf');
            if (!response.ok) throw new Error('Demo SWF not found on server');
            buffer = await response.arrayBuffer();
          }
          return { buffer, size: buffer.byteLength };
        },
        successMessage: 'Pong loaded! Use Up / Down arrows or W / S to play.'
      });
    } catch (e) {
      console.error('Demo error:', e);
      showToast('Could not load demo: ' + e.message, 'error');
    }
  }

  // Refresh and Render Game Library
  async function refreshLibrary() {
    try {
      const summaries = await window.gameDB.getAllSummaries();
      libraryCountBadge.textContent = summaries.length;

      // Update Lobby Section
      if (summaries.length > 0) {
        lobbyRecentSection.style.display = 'block';
        renderCards(summaries, lobbyGamesGrid);
      } else {
        lobbyRecentSection.style.display = 'none';
      }

      // Update Modal Grid
      renderCards(summaries, modalGamesGrid);
    } catch (err) {
      console.warn('Could not load game library summaries:', err);
    }
  }

  function renderCards(summaries, container) {
    container.innerHTML = '';
    if (summaries.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'library-empty';
      empty.textContent = 'No saved SWF files yet. Drop a file above to get started.';
      container.appendChild(empty);
      return;
    }

    summaries.forEach((game) => {
      const card = document.createElement('div');
      card.className = 'game-card';

      const sizeStr = game.size >= 1024 * 1024
        ? `${(game.size / (1024 * 1024)).toFixed(2)} MB`
        : `${Math.max(1, Math.round(game.size / 1024))} KB`;
      const dateStr = new Date(game.lastPlayed || game.addedAt).toLocaleDateString();

      const info = document.createElement('div');
      info.className = 'game-card-info';
      const nameEl = document.createElement('div');
      nameEl.className = 'game-card-name';
      nameEl.title = game.name;
      nameEl.textContent = game.name;
      const metaEl = document.createElement('div');
      metaEl.className = 'game-card-meta';
      metaEl.textContent = `${sizeStr} · ${dateStr}`;
      info.appendChild(nameEl);
      info.appendChild(metaEl);

      const actions = document.createElement('div');
      actions.className = 'game-card-actions';
      actions.innerHTML = `
        <button type="button" class="btn btn-primary btn-sm btn-play-game" title="Play">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <polygon points="6 4 20 12 6 20 6 4"></polygon>
          </svg>
          <span>Play</span>
        </button>
        <button type="button" class="btn btn-ghost btn-sm btn-icon-only btn-delete-game" title="Remove from Library" aria-label="Remove from Library">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <polyline points="3 6 5 6 21 6"></polyline>
            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
          </svg>
        </button>
      `;

      card.appendChild(info);
      card.appendChild(actions);

      // Event listener for playing game from library
      card.querySelector('.btn-play-game').addEventListener('click', async (e) => {
        e.stopPropagation();
        await launchGameById(game.id);
      });
      info.addEventListener('click', async () => {
        await launchGameById(game.id);
      });

      // Event listener for deleting game
      card.querySelector('.btn-delete-game').addEventListener('click', async (e) => {
        e.stopPropagation();
        if (confirm(`Remove "${game.name}" from your local library?`)) {
          await window.gameDB.deleteGame(game.id);
          showToast(`Removed "${game.name}"`, 'info');
          refreshLibrary();
        }
      });

      container.appendChild(card);
    });
  }

  async function launchGameById(id) {
    try {
      const record = await window.gameDB.getGame(id);
      if (!record || !record.data) throw new Error('Game data not found');

      await launchWithLoader({
        title: record.name,
        loadRecord: async () => ({
          buffer: record.data,
          size: record.size
        }),
        successMessage: `Now playing: ${record.name}`
      });
    } catch (e) {
      console.error(e);
      showToast('Failed to launch: ' + e.message, 'error');
    }
  }

  // Drag and Drop Handling on Lobby Dropzone
  dropzone.addEventListener('click', (e) => {
    // Only open file browser if user clicked the dropzone itself, not any button or actions!
    if (e.target.closest('#btn-demo-file') || e.target.closest('#btn-browse-file') || e.target.closest('button')) {
      return;
    }
    fileInput.click();
  });

  dropzone.addEventListener('dragover', (e) => {
    e.preventDefault();
    dropzone.classList.add('dragover');
  });

  dropzone.addEventListener('dragleave', () => {
    dropzone.classList.remove('dragover');
  });

  dropzone.addEventListener('drop', (e) => {
    e.preventDefault();
    dropzone.classList.remove('dragover');
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFile(e.dataTransfer.files[0]);
    }
  });

  // Global Drag & Drop Overlay
  let dragCounter = 0;
  window.addEventListener('dragenter', (e) => {
    e.preventDefault();
    dragCounter++;
    dragOverlay.classList.add('active');
  });

  window.addEventListener('dragleave', (e) => {
    e.preventDefault();
    dragCounter--;
    if (dragCounter <= 0) {
      dragCounter = 0;
      dragOverlay.classList.remove('active');
    }
  });

  window.addEventListener('dragover', (e) => {
    e.preventDefault();
  });

  window.addEventListener('drop', (e) => {
    e.preventDefault();
    dragCounter = 0;
    dragOverlay.classList.remove('active');
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFile(e.dataTransfer.files[0]);
    }
  });

  // File Input Change
  fileInput.addEventListener('change', (e) => {
    if (e.target.files && e.target.files.length > 0) {
      handleFile(e.target.files[0]);
      fileInput.value = ''; // reset
    }
  });

  // Navigation & Control Event Listeners
  btnHome.addEventListener('click', () => switchView('lobby'));
  btnBackLobby.addEventListener('click', () => switchView('lobby'));
  btnBrowseFile.addEventListener('click', (e) => {
    e.preventDefault();
    e.stopPropagation();
    fileInput.click();
  });
  btnDemoFile.addEventListener('click', (e) => {
    e.preventDefault();
    e.stopPropagation();
    loadDemo();
  });
  btnUploadNav.addEventListener('click', () => fileInput.click());
  ctrlOpenNew.addEventListener('click', () => fileInput.click());

  // Player Toolbar Controls
  ctrlRestart.addEventListener('click', () => {
    playUiSound('click');
    window.swfPlayer.restart();
    showToast('Game restarted', 'info');
  });

  ctrlPlayPause.addEventListener('click', () => {
    playUiSound('click');
    window.swfPlayer.togglePlay();
  });

  ctrlMute.addEventListener('click', () => {
    playUiSound('click');
    window.swfPlayer.toggleMute();
  });

  ctrlVolumeSlider.addEventListener('input', (e) => {
    window.swfPlayer.setVolume(e.target.value);
  });

  ctrlScaleMode.addEventListener('change', (e) => {
    playUiSound('click');
    window.swfPlayer.setScaleMode(e.target.value);
  });

  ctrlScreenshot.addEventListener('click', () => {
    playUiSound('click');
    try {
      window.swfPlayer.captureScreenshot();
      showToast('Screenshot downloaded!', 'success');
    } catch (err) {
      showToast('Screenshot error: ' + err.message, 'error');
    }
  });

  ctrlFullscreen.addEventListener('click', () => {
    playUiSound('click');
    window.swfPlayer.toggleFullscreen(stageViewport);
  });

  // Modal Management
  function closeAllModals() {
    modalLibrary.classList.remove('open');
    modalShortcuts.classList.remove('open');
    modalSettings.classList.remove('open');
  }

  btnLibrary.addEventListener('click', () => {
    playUiSound('click');
    refreshLibrary();
    modalLibrary.classList.add('open');
  });
  btnCloseLibrary.addEventListener('click', closeAllModals);
  btnModalCloseLibraryAction.addEventListener('click', closeAllModals);

  btnShortcuts.addEventListener('click', () => {
    playUiSound('click');
    modalShortcuts.classList.add('open');
  });
  btnCloseShortcuts.addEventListener('click', closeAllModals);
  btnShortcutsCloseAction.addEventListener('click', closeAllModals);

  btnSettings.addEventListener('click', () => {
    playUiSound('click');
    modalSettings.classList.add('open');
  });
  btnCloseSettings.addEventListener('click', closeAllModals);
  btnSettingsCloseAction.addEventListener('click', () => {
    // Save settings
    settings.autosave = settingAutosave.checked;
    settings.defaultScale = settingDefaultScale.value;
    settings.soundFx = settingSoundFx.checked;

    localStorage.setItem('swf_autosave', settings.autosave);
    localStorage.setItem('swf_default_scale', settings.defaultScale);
    localStorage.setItem('swf_soundfx', settings.soundFx);

    showToast('Preferences saved', 'success');
    closeAllModals();
  });

  // Backdrop click to close modals
  [modalLibrary, modalShortcuts, modalSettings].forEach((modal) => {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeAllModals();
    });
  });

  // Clear library actions
  async function handleClearLibrary() {
    if (confirm('Are you sure you want to delete all saved games from your local library? This cannot be undone.')) {
      await window.gameDB.clearAll();
      showToast('Library cleared', 'info');
      refreshLibrary();
    }
  }
  btnClearLibrary.addEventListener('click', handleClearLibrary);
  btnModalClearLibrary.addEventListener('click', handleClearLibrary);

  // Global Keyboard Shortcuts
  window.addEventListener('keydown', (e) => {
    // If typing inside an input or select, skip hotkeys
    if (['INPUT', 'SELECT', 'TEXTAREA'].includes(e.target.tagName)) return;

    if (e.key === 'Escape') {
      closeAllModals();
      return;
    }

    // If modal is open, don't trigger other hotkeys
    if (modalLibrary.classList.contains('open') || modalShortcuts.classList.contains('open') || modalSettings.classList.contains('open')) {
      return;
    }

    if (e.key === '?' || (e.shiftKey && e.key === '/')) {
      modalShortcuts.classList.toggle('open');
      return;
    }

    if (e.key === 'l' || e.key === 'L') {
      refreshLibrary();
      modalLibrary.classList.toggle('open');
      return;
    }

    if (e.key === 'o' || e.key === 'O') {
      fileInput.click();
      return;
    }

    // Player-specific hotkeys
    if (currentView === 'player') {
      // Don't intercept game input keys like Space or arrows if playing
      const isGameControlKey = ['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'KeyW', 'KeyS', 'KeyA', 'KeyD'].includes(e.code);
      if (isGameControlKey) {
        // Let the Flash game handle it
        return;
      }

      if (e.key === 'f' || e.key === 'F') {
        e.preventDefault();
        window.swfPlayer.toggleFullscreen(stageViewport);
      } else if (e.key === 'p' || e.key === 'P') {
        e.preventDefault();
        window.swfPlayer.togglePlay();
      } else if (e.key === 'r' || e.key === 'R') {
        e.preventDefault();
        window.swfPlayer.restart();
        showToast('Game restarted', 'info');
      } else if (e.key === 'm' || e.key === 'M') {
        e.preventDefault();
        window.swfPlayer.toggleMute();
      } else if (e.key === 's' || e.key === 'S') {
        e.preventDefault();
        try {
          window.swfPlayer.captureScreenshot();
          showToast('Screenshot downloaded!', 'success');
        } catch (err) {
          showToast('Screenshot error: ' + err.message, 'error');
        }
      }
    }
  });

  // Initialize Library on startup
  refreshLibrary();
});
