(() => {
  const storageKey = "etisal-aero-theme";
  const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");
  let preference;

  try {
    const saved = localStorage.getItem(storageKey);
    if (saved === "light" || saved === "dark") preference = saved;
  } catch {
    // The theme can still work for this visit when storage is unavailable.
  }

  function applyTheme() {
    const theme = preference ?? (systemTheme.matches ? "dark" : "light");
    document.documentElement.classList.toggle("dark", theme === "dark");
    document.documentElement.style.colorScheme = theme;
  }

  applyTheme();
  systemTheme.addEventListener("change", applyTheme);

  window.addEventListener("etisal:toggle-theme", () => {
    preference = document.documentElement.classList.contains("dark")
      ? "light"
      : "dark";

    applyTheme();

    try {
      localStorage.setItem(storageKey, preference);
    } catch {
      // Keep the selected theme active for this visit.
    }
  });
})();