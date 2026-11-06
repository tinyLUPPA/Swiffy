/**
 * SWF Player Management Wrapper for Ruffle
 */

class SWFPlayerManager {
  constructor() {
    this.container = null;
    this.player = null;
    this.currentBuffer = null;
    this.currentTitle = 'Flash Game';
    this.isPlaying = false;
    this.isMuted = false;
    this.volume = 1.0;
    this.scaleMode = 'showAll'; // showAll | exactFit | noScale | noBorder
    this.metadata = null;
    this.onStateChange = null;
    this.onMetadata = null;
    this.audioContext = null;
  }

  init(containerElement, callbacks = {}) {
    this.container = containerElement;
    this.onStateChange = callbacks.onStateChange || (() => {});
    this.onMetadata = callbacks.onMetadata || (() => {});
  }

  /**
   * Ensures Ruffle instance is ready.
   */
  async getRuffle() {
    if (window.RufflePlayer && window.RufflePlayer.newest) {
      return window.RufflePlayer.newest();
    }

    // If local ruffle.js hasn't loaded yet or CDN fallback is needed:
    return new Promise((resolve, reject) => {
      let attempts = 0;
      const check = setInterval(() => {
        attempts++;
        if (window.RufflePlayer && window.RufflePlayer.newest) {
          clearInterval(check);
          resolve(window.RufflePlayer.newest());
        } else if (attempts > 50) {
          clearInterval(check);
          // Try dynamically loading from CDN as fallback
          const script = document.createElement('script');
          script.src = 'https://unpkg.com/@ruffle-rs/ruffle';
          script.onload = () => {
            if (window.RufflePlayer && window.RufflePlayer.newest) {
              resolve(window.RufflePlayer.newest());
            } else {
              reject(new Error('Failed to initialize Ruffle Player engine.'));
            }
          };
          script.onerror = () => reject(new Error('Unable to load Ruffle engine.'));
          document.head.appendChild(script);
        }
      }, 100);
    });
  }

  /**
   * Loads an SWF from an ArrayBuffer
   */
  async loadSWF(arrayBuffer, title = 'Flash Game') {
    if (!this.container) throw new Error('Player container not initialized');

    this.currentBuffer = arrayBuffer.slice(0); // clone buffer
    this.currentTitle = title;

    const ruffle = await this.getRuffle();

    // Clear previous player
    this.destroyCurrentPlayer();

    // Configure Ruffle parameters
    window.RufflePlayer = window.RufflePlayer || {};
    window.RufflePlayer.config = {
      autoplay: 'on',
      unmuteOverlay: 'hidden',
      letterbox: this.scaleMode === 'exactFit' ? 'off' : 'on',
      scale: this.scaleMode,
      quality: 'high',
      warnOnUnsupportedContent: false,
      splashScreen: false,
      logLevel: 'warn',
      volume: this.isMuted ? 0 : this.volume
    };

    // Create fresh player element
    this.player = ruffle.createPlayer();
    this.player.id = 'active-ruffle-player';
    this.player.style.width = '100%';
    this.player.style.height = '100%';
    this.player.style.display = 'block';

    this.container.appendChild(this.player);

    try {
      await this.player.load({
        data: this.currentBuffer,
        allowScriptAccess: true,
        autoplay: 'on',
        letterbox: this.scaleMode === 'exactFit' ? 'off' : 'on',
        scale: this.scaleMode,
        quality: 'high'
      });

      this.isPlaying = true;
      this.applyVolume();

      // Trigger resize dispatch and focus player
      setTimeout(() => {
        window.dispatchEvent(new Event('resize'));
        if (this.player) {
          const canvas = this.player.shadowRoot ? this.player.shadowRoot.querySelector('canvas') : this.player.querySelector('canvas');
          if (canvas) canvas.focus();
        }
      }, 150);

      // Poll briefly for metadata (width, height, etc.)
      this.extractMetadata();

      this.notifyState();
      return true;
    } catch (err) {
      console.error('Error loading SWF:', err);
      throw err;
    }
  }

  destroyCurrentPlayer() {
    if (this.player) {
      try {
        if (typeof this.player.pause === 'function') {
          this.player.pause();
        }
      } catch (e) {
        // ignore
      }
      if (this.player.parentNode) {
        this.player.parentNode.removeChild(this.player);
      }
      this.player = null;
    }
    this.metadata = null;
  }

  extractMetadata() {
    let attempts = 0;
    const interval = setInterval(() => {
      attempts++;
      if (this.player && this.player.metadata) {
        this.metadata = this.player.metadata;
        clearInterval(interval);
        this.onMetadata(this.metadata);
      } else if (attempts > 30) {
        clearInterval(interval);
      }
    }, 150);
  }

  async restart() {
    if (!this.currentBuffer) return;
    await this.loadSWF(this.currentBuffer, this.currentTitle);
  }

  togglePlay() {
    if (!this.player) return;
    try {
      if (this.isPlaying) {
        if (typeof this.player.pause === 'function') {
          this.player.pause();
        }
        this.isPlaying = false;
      } else {
        if (typeof this.player.play === 'function') {
          this.player.play();
        }
        this.isPlaying = true;
      }
    } catch (e) {
      console.warn('Playback toggle fallback', e);
      this.isPlaying = !this.isPlaying;
    }
    this.notifyState();
  }

  setVolume(val) {
    this.volume = Math.max(0, Math.min(1, parseFloat(val)));
    if (this.volume > 0 && this.isMuted) {
      this.isMuted = false;
    }
    this.applyVolume();
    this.notifyState();
  }

  toggleMute() {
    this.isMuted = !this.isMuted;
    this.applyVolume();
    this.notifyState();
  }

  applyVolume() {
    if (!this.player) return;
    const effVolume = this.isMuted ? 0 : this.volume;
    try {
      if ('volume' in this.player) {
        this.player.volume = effVolume;
      }
      if (typeof this.player.setIsMuted === 'function') {
        this.player.setIsMuted(this.isMuted);
      }
    } catch (e) {
      console.warn('Volume setting error', e);
    }
  }

  setScaleMode(mode) {
    this.scaleMode = mode;
    if (this.player) {
      // Re-load current buffer with updated scaling configuration
      this.loadSWF(this.currentBuffer, this.currentTitle);
    }
  }

  captureScreenshot() {
    if (!this.player) return null;

    let canvas = null;
    if (this.player.shadowRoot) {
      canvas = this.player.shadowRoot.querySelector('canvas');
    }
    if (!canvas) {
      canvas = this.player.querySelector('canvas');
    }

    if (!canvas) {
      throw new Error('Canvas element not found in Ruffle player.');
    }

    try {
      const dataUrl = canvas.toDataURL('image/png');
      const filename = `${this.currentTitle.replace(/[^a-z0-9_-]/gi, '_')}_screenshot.png`;
      const link = document.createElement('a');
      link.download = filename;
      link.href = dataUrl;
      link.click();
      return true;
    } catch (err) {
      console.error('Screenshot error:', err);
      throw err;
    }
  }

  toggleFullscreen(elementToFullscreen) {
    const target = elementToFullscreen || this.container;
    if (!document.fullscreenElement) {
      if (target.requestFullscreen) {
        target.requestFullscreen().catch(err => {
          console.warn('Fullscreen request failed:', err);
        });
      }
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
      }
    }
  }

  notifyState() {
    this.onStateChange({
      isPlaying: this.isPlaying,
      isMuted: this.isMuted,
      volume: this.volume,
      scaleMode: this.scaleMode,
      title: this.currentTitle,
      hasMovie: !!this.currentBuffer
    });
  }
}

window.swfPlayer = new SWFPlayerManager();
