/**
 * Theme Toggle - LearnCode Portfolio
 * Dark/Light mode switching with localStorage persistence
 */

(function() {
  'use strict';

  const THEME_KEY = 'learncode-theme';
  const THEME_ATTRIBUTE = 'data-theme';

  class ThemeManager {
    constructor() {
      this.toggleButtons = [];
      this.currentTheme = 'light';
      
      this.init();
    }

    init() {
      // Load saved theme or detect preference
      this.loadTheme();
      
      // Find all toggle buttons
      this.toggleButtons = document.querySelectorAll('[data-theme-toggle]');
      
      // Bind events
      this.bindEvents();
      
      // Update UI
      this.updateUI();
    }

    loadTheme() {
      // Check localStorage first
      const savedTheme = localStorage.getItem(THEME_KEY);
      
      if (savedTheme && (savedTheme === 'light' || savedTheme === 'dark')) {
        this.currentTheme = savedTheme;
      } else {
        // Check system preference
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        this.currentTheme = prefersDark ? 'dark' : 'light';
      }
      
      this.applyTheme(this.currentTheme);
    }

    saveTheme(theme) {
      localStorage.setItem(THEME_KEY, theme);
    }

    applyTheme(theme) {
      document.documentElement.setAttribute(THEME_ATTRIBUTE, theme);
      this.currentTheme = theme;
      
      // Dispatch custom event for other components
      window.dispatchEvent(new CustomEvent('themechange', { 
        detail: { theme: theme }
      }));
    }

    toggle() {
      const newTheme = this.currentTheme === 'light' ? 'dark' : 'light';
      this.applyTheme(newTheme);
      this.saveTheme(newTheme);
      this.updateUI();
    }

    setTheme(theme) {
      if (theme !== 'light' && theme !== 'dark') return;
      
      this.applyTheme(theme);
      this.saveTheme(theme);
      this.updateUI();
    }

    updateUI() {
      this.toggleButtons.forEach(button => {
        const isDark = this.currentTheme === 'dark';
        
        // Update icon
        button.innerHTML = isDark ? this.getMoonIcon() : this.getSunIcon();
        
        // Update aria-label
        button.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
        button.setAttribute('title', isDark ? 'Switch to light mode' : 'Switch to dark mode');
      });
    }

    getSunIcon() {
      return `
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="12" cy="12" r="4"/>
          <path d="M12 2v2"/>
          <path d="M12 20v2"/>
          <path d="M4.93 4.93l1.41 1.41"/>
          <path d="M17.66 17.66l1.41 1.41"/>
          <path d="M2 12h2"/>
          <path d="M20 12h2"/>
          <path d="M6.34 17.66l-1.41 1.41"/>
          <path d="M19.07 4.93l-1.41 1.41"/>
        </svg>
      `;
    }

    getMoonIcon() {
      return `
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>
        </svg>
      `;
    }

    bindEvents() {
      // Toggle buttons
      this.toggleButtons.forEach(button => {
        button.addEventListener('click', (e) => {
          e.preventDefault();
          this.toggle();
        });
      });

      // System preference change
      const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
      mediaQuery.addEventListener('change', (e) => {
        // Only auto-switch if user hasn't manually set a preference
        if (!localStorage.getItem(THEME_KEY)) {
          this.setTheme(e.matches ? 'dark' : 'light');
        }
      });
    }
  }

  // Initialize when DOM is ready
  function initTheme() {
    window.themeManager = new ThemeManager();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initTheme);
  } else {
    initTheme();
  }

  // Expose global function for programmatic theme switching
  window.setTheme = function(theme) {
    if (window.themeManager) {
      window.themeManager.setTheme(theme);
    }
  };
})();
