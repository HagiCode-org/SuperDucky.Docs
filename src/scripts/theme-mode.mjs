// Puts a `dark` class on <html> when the page is in dark mode. @hagicode/ui's theme.css keeps its dark tokens under `.dark`,
// so the class is what switches them on. Starlight pages set data-theme to light or dark; the landing page sets nothing and
// follows the system preference. Inline in <head> so the class is in place before the first paint.
export const THEME_MODE_SCRIPT = `(function () {
  var root = document.documentElement;
  var system = window.matchMedia('(prefers-color-scheme: dark)');
  function sync() {
    var explicit = root.getAttribute('data-theme');
    root.classList.toggle('dark', explicit ? explicit === 'dark' : system.matches);
  }
  sync();
  new MutationObserver(sync).observe(root, { attributes: true, attributeFilter: ['data-theme'] });
  system.addEventListener('change', sync);
})();`
