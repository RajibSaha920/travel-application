
  // Disable right-click context menu
  document.addEventListener('contextmenu', function (e) {
    e.preventDefault();
  });

  // Disable F12, View Source, and DevTools shortcuts
  document.addEventListener('keydown', function (e) {
    const key = e.key.toLowerCase();

    // F12
    if (e.key === 'F12') {
      e.preventDefault();
      return false;
    }

    // Windows/Linux: Ctrl + Shift + I / J / C (DevTools)
    if (e.ctrlKey && e.shiftKey && ['i', 'j', 'c'].includes(key)) {
      e.preventDefault();
      return false;
    }

    // Windows/Linux: Ctrl + U (View Source) or Ctrl + S (Save Page)
    if (e.ctrlKey && ['u', 's'].includes(key)) {
      e.preventDefault();
      return false;
    }

    // macOS: Cmd + Option + I / J / U / C
    if (e.metaKey && e.altKey && ['i', 'j', 'u', 'c'].includes(key)) {
      e.preventDefault();
      return false;
    }

    // macOS: Cmd + U (View Source) or Cmd + S (Save Page)
    if (e.metaKey && ['u', 's'].includes(key)) {
      e.preventDefault();
      return false;
    }
  });
