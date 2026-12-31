
const themeToggle = document.getElementById("themeToggle");

const themeMeta = document.querySelector(
    'meta[name="theme-color"]'
);


// Применение темы
function setTheme(theme) {

    const dark = theme === "dark";

    document.body.classList.toggle("dark", dark);

    themeToggle.textContent = dark ? "🌙" : "☀️";

    themeToggle.setAttribute(
        "aria-label",
        dark ? "Включить светлую тему" : "Включить тёмную тему"
    );

    themeMeta.setAttribute(
        "content",
        dark ? "#080a10" : "#ffffff"
    );

    localStorage.setItem("kgs-theme", theme);
}


// Загружаем сохранённую тему
const savedTheme = localStorage.getItem("kgs-theme");

setTheme(savedTheme === "dark" ? "dark" : "light");


// Переключение темы
themeToggle.addEventListener("click", () => {

    const currentTheme = document.body.classList.contains("dark")
        ? "dark"
        : "light";

    const newTheme = currentTheme === "dark"
        ? "light"
        : "dark";

    setTheme(newTheme);

});
