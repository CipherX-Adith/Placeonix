/**
 * timeSync.js - Placeonix Authoritative Time Synchronization Engine
 * Ensures high-precision client-server time synchronization, IST localization,
 * drift compensation, dynamic deadline countdowns, and live clock updates.
 */

(function (root, factory) {
  if (typeof define === 'function' && define.amd) {
    define([], factory);
  } else if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.PlaceonixTime = factory();
    root.TimeSync = root.PlaceonixTime; // Convenient alias
  }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  // State
  let serverOffsetMs = 0;
  let isSynchronized = false;
  let lastSyncTimestamp = 0;
  let roundTripLatencyMs = 0;
  let syncIntervalId = null;
  let clockIntervalId = null;
  let tickListeners = new Set();
  let minuteListeners = new Set();
  let lastDispatchedMinute = -1;

  const SYNC_INTERVAL_MS = 60 * 1000; // Resync every 60 seconds

  function getBaseApiUrl() {
    if (typeof window !== 'undefined' && window.CONFIG && window.CONFIG.API_BASE_URL) {
      return window.CONFIG.API_BASE_URL;
    }
    if (typeof window !== 'undefined' && window.location && window.location.protocol !== 'file:') {
      return `${window.location.origin}/api`;
    }
    return 'http://localhost:5000/api';
  }

  /**
   * Calculates clock offset using NTP-like algorithm
   */
  function applySync(serverEpochMs, requestStartTime, responseEndTime) {
    if (!serverEpochMs || isNaN(serverEpochMs)) return;
    const rtt = Math.max(0, responseEndTime - requestStartTime);
    roundTripLatencyMs = rtt;
    // Estimated server time at responseEndTime is serverEpochMs + (rtt / 2)
    const estimatedServerNow = serverEpochMs + Math.round(rtt / 2);
    const newOffset = estimatedServerNow - responseEndTime;

    // Smooth offset update (if already synced, blend 70% old, 30% new to reduce jitter)
    if (isSynchronized) {
      serverOffsetMs = Math.round(serverOffsetMs * 0.6 + newOffset * 0.4);
    } else {
      serverOffsetMs = newOffset;
    }

    isSynchronized = true;
    lastSyncTimestamp = Date.now();

    // Trigger update of live elements immediately
    PlaceonixTime.updateLiveElements();
  }

  const PlaceonixTime = {
    /**
     * Returns the synchronized current Date object
     */
    now() {
      return new Date(Date.now() + serverOffsetMs);
    },

    /**
     * Returns synchronized current epoch timestamp (ms)
     */
    epoch() {
      return Date.now() + serverOffsetMs;
    },

    /**
     * Returns current server clock offset in milliseconds
     */
    getOffset() {
      return serverOffsetMs;
    },

    /**
     * Checks if authoritative server sync has occurred
     */
    isSynced() {
      return isSynchronized;
    },

    /**
     * Returns diagnostic sync info
     */
    getSyncInfo() {
      return {
        isSynchronized,
        serverOffsetMs,
        roundTripLatencyMs,
        lastSyncTimestamp,
        currentSyncedISO: this.now().toISOString(),
      };
    },

    /**
     * Sync with backend server endpoint
     */
    async syncWithServer(force = false) {
      if (!force && isSynchronized && Date.now() - lastSyncTimestamp < 25000) {
        return; // Avoid hammering if synced recently
      }

      const t0 = Date.now();
      try {
        const url = `${getBaseApiUrl()}/time`;
        const res = await fetch(url, { method: 'GET', cache: 'no-store' });
        const t1 = Date.now();

        if (res.ok) {
          const data = await res.json();
          const serverEpoch = data.epoch || (data.timestamp ? new Date(data.timestamp).getTime() : null);
          if (serverEpoch) {
            applySync(serverEpoch, t0, t1);
            return;
          }
        }
        
        // Fallback: check Date or X-Server-Time header
        const dateHeader = res.headers.get('x-server-time') || res.headers.get('date');
        if (dateHeader) {
          const serverTime = new Date(dateHeader).getTime();
          applySync(serverTime, t0, t1);
        }
      } catch (err) {
        // Fallback to health endpoint if time endpoint unavailable
        try {
          const res = await fetch(`${getBaseApiUrl()}/health`, { method: 'GET', cache: 'no-store' });
          const t1 = Date.now();
          const dateHeader = res.headers.get('x-server-time') || res.headers.get('date');
          if (dateHeader) {
            applySync(new Date(dateHeader).getTime(), t0, t1);
          }
        } catch (e) {
          // Keep current offset or device time
        }
      }
    },

    /**
     * Synchronize from an HTTP response header (e.g. X-Server-Time or Date)
     */
    syncWithHeader(serverHeaderVal) {
      if (!serverHeaderVal) return;
      try {
        const serverEpoch = typeof serverHeaderVal === 'number' 
          ? serverHeaderVal 
          : new Date(serverHeaderVal).getTime();
        if (!isNaN(serverEpoch)) {
          const now = Date.now();
          // Assume ~50ms average RTT if called from interceptor
          applySync(serverEpoch, now - 50, now);
        }
      } catch (e) {}
    },

    /**
     * Format a Date into Indian Standard Time (IST) / standard dashboard format
     */
    formatDateTime(dateInput, options = {}) {
      if (!dateInput) return '—';
      const d = typeof dateInput === 'string' || typeof dateInput === 'number' ? new Date(dateInput) : dateInput;
      if (isNaN(d.getTime())) return '—';

      const defaultOpts = {
        weekday: 'short',
        month: 'short',
        day: 'numeric',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true,
      };

      try {
        const datePart = d.toLocaleDateString('en-IN', {
          weekday: options.weekday || defaultOpts.weekday,
          month: options.month || defaultOpts.month,
          day: options.day || defaultOpts.day,
          year: options.year || defaultOpts.year,
        });
        const timePart = d.toLocaleTimeString('en-IN', {
          hour: options.hour || defaultOpts.hour,
          minute: options.minute || defaultOpts.minute,
          second: options.second !== undefined ? options.second : defaultOpts.second,
          hour12: options.hour12 !== undefined ? options.hour12 : true,
        });
        return `${datePart} • ${timePart}`;
      } catch (e) {
        return d.toLocaleString();
      }
    },

    /**
     * Format date only (e.g., 24 Sep 2026)
     */
    formatDate(dateInput, options = {}) {
      if (!dateInput) return '—';
      const d = typeof dateInput === 'string' || typeof dateInput === 'number' ? new Date(dateInput) : dateInput;
      if (isNaN(d.getTime())) return '—';

      return d.toLocaleDateString('en-IN', {
        day: options.day || 'numeric',
        month: options.month || 'short',
        year: options.year || 'numeric',
        ...options,
      });
    },

    /**
     * Format time only (e.g., 11:15 AM)
     */
    formatTime(dateInput, options = {}) {
      if (!dateInput) return '—';
      const d = typeof dateInput === 'string' || typeof dateInput === 'number' ? new Date(dateInput) : dateInput;
      if (isNaN(d.getTime())) return '—';

      return d.toLocaleTimeString('en-IN', {
        hour: options.hour || '2-digit',
        minute: options.minute || '2-digit',
        hour12: options.hour12 !== undefined ? options.hour12 : true,
        ...options,
      });
    },

    /**
     * Calculate days until a future date with synced time
     */
    daysUntil(targetDateInput) {
      if (!targetDateInput) return 0;
      const target = new Date(targetDateInput);
      if (isNaN(target.getTime())) return 0;

      const now = this.now();
      const diffMs = target.getTime() - now.getTime();
      return Math.ceil(diffMs / (1000 * 60 * 60 * 24));
    },

    /**
     * Get detailed countdown object with urgency level
     */
    getCountdown(targetDateInput) {
      if (!targetDateInput) {
        return { isPast: true, text: 'No deadline', days: 0, hours: 0, minutes: 0, seconds: 0, urgency: 'passed' };
      }

      const target = new Date(targetDateInput);
      if (isNaN(target.getTime())) {
        return { isPast: true, text: 'Invalid date', days: 0, hours: 0, minutes: 0, seconds: 0, urgency: 'passed' };
      }

      const now = this.now();
      const diffMs = target.getTime() - now.getTime();

      if (diffMs <= 0) {
        return {
          isPast: true,
          totalMs: 0,
          days: 0,
          hours: 0,
          minutes: 0,
          seconds: 0,
          text: 'Deadline Passed',
          badgeText: 'Closed',
          urgency: 'passed',
        };
      }

      const totalSeconds = Math.floor(diffMs / 1000);
      const days = Math.floor(totalSeconds / (24 * 3600));
      const hours = Math.floor((totalSeconds % (24 * 3600)) / 3600);
      const minutes = Math.floor((totalSeconds % 3600) / 60);
      const seconds = totalSeconds % 60;

      let urgency = 'normal';
      let text = '';
      let badgeText = '';

      if (days === 0) {
        urgency = 'critical';
        text = `${String(hours).padStart(2, '0')}h ${String(minutes).padStart(2, '0')}m ${String(seconds).padStart(2, '0')}s left`;
        badgeText = `Closes in ${hours}h ${minutes}m`;
      } else if (days <= 3) {
        urgency = 'warning';
        text = `${days}d ${hours}h left`;
        badgeText = `Closes in ${days}d`;
      } else {
        urgency = 'normal';
        text = `${days} days left`;
        badgeText = `${days}d left`;
      }

      return {
        isPast: false,
        totalMs: diffMs,
        days,
        hours,
        minutes,
        seconds,
        text,
        badgeText,
        urgency,
      };
    },

    /**
     * Human-friendly relative time ("Just now", "5m ago", "2h ago", "yesterday", etc.)
     */
    formatRelative(dateInput) {
      if (!dateInput) return '—';
      const d = typeof dateInput === 'string' || typeof dateInput === 'number' ? new Date(dateInput) : dateInput;
      if (isNaN(d.getTime())) return '—';

      const now = this.now();
      const diffSec = Math.round((now.getTime() - d.getTime()) / 1000);

      // Future dates
      if (diffSec < -1) {
        const absSec = Math.abs(diffSec);
        if (absSec < 60) return `in ${absSec}s`;
        if (absSec < 3600) return `in ${Math.floor(absSec / 60)}m`;
        if (absSec < 86400) return `in ${Math.floor(absSec / 3600)}h`;
        const dCount = Math.floor(absSec / 86400);
        return dCount === 1 ? 'tomorrow' : `in ${dCount} days`;
      }

      // Past dates
      if (diffSec < 15) return 'Just now';
      if (diffSec < 60) return `${diffSec}s ago`;
      if (diffSec < 3600) return `${Math.floor(diffSec / 60)}m ago`;
      if (diffSec < 86400) return `${Math.floor(diffSec / 3600)}h ago`;
      const days = Math.floor(diffSec / 86400);
      if (days === 1) return 'Yesterday';
      if (days < 7) return `${days}d ago`;
      return this.formatDate(d);
    },

    /**
     * Contextual greeting synced with real hour
     */
    getGreeting() {
      const h = this.now().getHours();
      if (h >= 4 && h < 12) return 'Good morning';
      if (h >= 12 && h < 17) return 'Good afternoon';
      if (h >= 17 && h < 22) return 'Good evening';
      return 'Good night';
    },

    /**
     * Register callbacks for 1-second clock ticks
     */
    onTick(fn) {
      if (typeof fn === 'function') tickListeners.add(fn);
      return () => tickListeners.delete(fn);
    },

    /**
     * Register callbacks for 1-minute roll-overs
     */
    onMinute(fn) {
      if (typeof fn === 'function') minuteListeners.add(fn);
      return () => minuteListeners.delete(fn);
    },

    /**
     * Bind and start live clock rendering on target elements
     */
    initLiveClock(textElementId = 'live-datetime-text', pillElementId = 'live-datetime-pill') {
      const textEl = typeof textElementId === 'string' ? document.getElementById(textElementId) : textElementId;
      const pillEl = typeof pillElementId === 'string' ? document.getElementById(pillElementId) : pillElementId;

      if (!textEl && !pillEl) return;

      const update = () => {
        const now = this.now();
        const formatted = this.formatDateTime(now);

        if (textEl) {
          textEl.textContent = formatted;
        }

        if (pillEl) {
          const syncStatus = isSynchronized ? '• Live Synced' : '• Local';
          pillEl.setAttribute('title', `Placeonix Authoritative Clock (${formatted}) ${syncStatus}`);
        }
      };

      // Immediate update
      update();

      // Register tick listener
      this.onTick(update);
    },

    /**
     * Scan DOM and update elements with data attributes:
     * - [data-time-ago="<ISO_DATE>"]
     * - [data-countdown="<ISO_DATE>"]
     * - [data-synced-greeting]
     */
    updateLiveElements() {
      if (typeof document === 'undefined') return;

      // Update time-ago elements
      document.querySelectorAll('[data-time-ago]').forEach((el) => {
        const iso = el.getAttribute('data-time-ago');
        if (iso) {
          el.textContent = this.formatRelative(iso);
        }
      });

      // Update countdown elements
      document.querySelectorAll('[data-countdown]').forEach((el) => {
        const iso = el.getAttribute('data-countdown');
        if (iso) {
          const cd = this.getCountdown(iso);
          el.textContent = cd.text;
          el.setAttribute('data-urgency', cd.urgency);
        }
      });

      // Update greetings if tagged
      document.querySelectorAll('[data-synced-greeting]').forEach((el) => {
        el.textContent = this.getGreeting();
      });
    },

    /**
     * Start the internal master ticker loop
     */
    startMasterTicker() {
      if (clockIntervalId) return;

      const tick = () => {
        const now = this.now();
        const currentMinute = now.getMinutes();

        // Dispatch ticks to all subscribers
        tickListeners.forEach((fn) => {
          try { fn(now); } catch (e) { console.error('TimeSync tick error:', e); }
        });

        // Check for minute rollover
        if (currentMinute !== lastDispatchedMinute) {
          lastDispatchedMinute = currentMinute;
          this.updateLiveElements();
          minuteListeners.forEach((fn) => {
            try { fn(now); } catch (e) { console.error('TimeSync minute error:', e); }
          });
        }
      };

      tick();
      clockIntervalId = setInterval(tick, 1000);
    },

    /**
     * Initialize synchronization and listeners
     */
    init() {
      this.syncWithServer();
      this.startMasterTicker();

      // Background periodic sync
      if (!syncIntervalId) {
        syncIntervalId = setInterval(() => this.syncWithServer(), SYNC_INTERVAL_MS);
      }

      // Re-sync on visibility change (e.g. user switches back to tab)
      if (typeof document !== 'undefined') {
        document.addEventListener('visibilitychange', () => {
          if (document.visibilityState === 'visible') {
            this.syncWithServer(true);
            this.updateLiveElements();
          }
        });
      }

      // Re-sync on window focus
      if (typeof window !== 'undefined') {
        window.addEventListener('focus', () => {
          this.syncWithServer(true);
          this.updateLiveElements();
        });

        // Re-sync when network reconnects
        window.addEventListener('online', () => {
          this.syncWithServer(true);
        });
      }
    },
  };

  // Auto-initialize when loaded in browser environment
  if (typeof window !== 'undefined') {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => PlaceonixTime.init());
    } else {
      PlaceonixTime.init();
    }
  }

  return PlaceonixTime;
});
