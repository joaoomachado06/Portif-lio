let theme = localStorage.getItem("theme") || "dark";
document.documentElement.setAttribute("data-theme", theme);

document.getElementById("themeToggle").addEventListener("click", () => {
    theme = theme === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
});
