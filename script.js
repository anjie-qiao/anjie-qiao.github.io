const root = document.documentElement;
const themeToggle = document.querySelector("[data-theme-toggle]");
const currentYear = document.querySelector("[data-year]");

const savedTheme = localStorage.getItem("anjie-qiao-theme");
const systemPrefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

if (savedTheme === "dark" || (!savedTheme && systemPrefersDark)) {
  root.dataset.theme = "dark";
}

function updateThemeLabel() {
  const isDark = root.dataset.theme === "dark";
  themeToggle.setAttribute("aria-label", `Switch to ${isDark ? "light" : "dark"} theme`);
}

themeToggle.addEventListener("click", () => {
  const isDark = root.dataset.theme === "dark";
  root.dataset.theme = isDark ? "light" : "dark";
  localStorage.setItem("anjie-qiao-theme", root.dataset.theme);
  updateThemeLabel();
});

currentYear.textContent = new Date().getFullYear();
updateThemeLabel();
