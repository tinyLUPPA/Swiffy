/**
 * IndexedDB Storage Helper for Swiffy (Web SWF Player)
 * Handles persistent local storage of uploaded SWF games.
 */

const DB_NAME = 'SWFPlayerDB';
const DB_VERSION = 1;
const STORE_NAME = 'games';

class GameDatabase {
  constructor() {
    this.db = null;
    this.initPromise = null;
  }

  async init() {
    if (this.db) return this.db;
    if (this.initPromise) return this.initPromise;

    this.initPromise = new Promise((resolve, reject) => {
      const request = indexedDB.open(DB_NAME, DB_VERSION);

      request.onupgradeneeded = (event) => {
        const db = event.target.result;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          const store = db.createObjectStore(STORE_NAME, { keyPath: 'id' });
          store.createIndex('name', 'name', { unique: false });
          store.createIndex('addedAt', 'addedAt', { unique: false });
          store.createIndex('lastPlayed', 'lastPlayed', { unique: false });
        }
      };

      request.onsuccess = (event) => {
        this.db = event.target.result;
        resolve(this.db);
      };

      request.onerror = (event) => {
        console.error('IndexedDB error:', event.target.error);
        reject(event.target.error);
      };
    });

    return this.initPromise;
  }

  async saveGame(game) {
    const db = await this.init();
    return new Promise((resolve, reject) => {
      const tx = db.transaction([STORE_NAME], 'readwrite');
      const store = tx.objectStore(STORE_NAME);

      const record = {
        id: game.id || 'swf_' + Date.now() + '_' + Math.random().toString(36).substr(2, 6),
        name: game.name || 'Untitled Flash Game',
        size: game.size || (game.data ? game.data.byteLength : 0),
        addedAt: game.addedAt || Date.now(),
        lastPlayed: Date.now(),
        data: game.data // ArrayBuffer
      };

      const req = store.put(record);
      req.onsuccess = () => resolve(record);
      req.onerror = () => reject(req.error);
    });
  }

  async getAllSummaries() {
    const db = await this.init();
    return new Promise((resolve, reject) => {
      const tx = db.transaction([STORE_NAME], 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const req = store.getAll();

      req.onsuccess = () => {
        // Return without the large ArrayBuffer to save memory when just listing
        const summaries = (req.result || []).map(item => ({
          id: item.id,
          name: item.name,
          size: item.size,
          addedAt: item.addedAt,
          lastPlayed: item.lastPlayed
        })).sort((a, b) => (b.lastPlayed || b.addedAt) - (a.lastPlayed || a.addedAt));
        resolve(summaries);
      };

      req.onerror = () => reject(req.error);
    });
  }

  async getGame(id) {
    const db = await this.init();
    return new Promise((resolve, reject) => {
      const tx = db.transaction([STORE_NAME], 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const req = store.get(id);

      req.onsuccess = () => {
        if (req.result) {
          // Update lastPlayed timestamp asynchronously
          this.touchLastPlayed(id);
          resolve(req.result);
        } else {
          resolve(null);
        }
      };

      req.onerror = () => reject(req.error);
    });
  }

  async touchLastPlayed(id) {
    try {
      const db = await this.init();
      const tx = db.transaction([STORE_NAME], 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      const req = store.get(id);
      req.onsuccess = () => {
        if (req.result) {
          req.result.lastPlayed = Date.now();
          store.put(req.result);
        }
      };
    } catch (e) {
      console.warn('Could not update lastPlayed', e);
    }
  }

  async deleteGame(id) {
    const db = await this.init();
    return new Promise((resolve, reject) => {
      const tx = db.transaction([STORE_NAME], 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      const req = store.delete(id);
      req.onsuccess = () => resolve(true);
      req.onerror = () => reject(req.error);
    });
  }

  async clearAll() {
    const db = await this.init();
    return new Promise((resolve, reject) => {
      const tx = db.transaction([STORE_NAME], 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      const req = store.clear();
      req.onsuccess = () => resolve(true);
      req.onerror = () => reject(req.error);
    });
  }
}

// Global singleton instance
window.gameDB = new GameDatabase();
