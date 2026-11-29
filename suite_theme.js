/* SecOps Portal — Shared Theme Controller (Dark / Light synced across suite) */
(function () {
  var STORAGE_KEY = 'secops_theme';

  function getPreferredTheme() {
    try {
      var saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'dark' || saved === 'light') return saved;
    } catch (e) {}
    return 'dark';
  }

  function applyTheme(theme) {
    var isDark = theme === 'dark';
    document.documentElement.classList.toggle('dark', isDark);
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch (e) {}
    updateToggleButton(isDark);
  }

  function updateToggleButton(isDark) {
    var btn = document.getElementById('btnThemeToggle');
    if (!btn) return;
    var sunIcon = '<svg class="w-3.5 h-3.5 text-amber-300" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"/></svg>';
    var moonIcon = '<svg class="w-3.5 h-3.5 text-sky-300" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"/></svg>';
    btn.innerHTML = isDark
      ? sunIcon + '<span class="hidden sm:inline">Light</span>'
      : moonIcon + '<span class="hidden sm:inline">Dark</span>';
    btn.title = isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode';
  }

  window.toggleSuiteTheme = function () {
    var next = document.documentElement.classList.contains('dark') ? 'light' : 'dark';
    applyTheme(next);
  };

  // Apply immediately to avoid flash of unstyled/wrong theme
  applyTheme(getPreferredTheme());

  document.addEventListener('DOMContentLoaded', function () {
    updateToggleButton(document.documentElement.classList.contains('dark'));
  });
})();
