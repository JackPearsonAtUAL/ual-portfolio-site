//----------------------------
// #region Variables

// Theme Toggle 
let theme = localStorage.getItem("theme");
const themeToggle = document.getElementById("theme-toggle");
const _html = document.querySelector("html");

// #endregion

//----------------------------
// #region Event Listeners
themeToggle.addEventListener("click", swapThemeSetting);

// #endregion

//----------------------------
// #region Live Loop

getThemeSetting();
// #endregion

//----------------------------
// #region Functions

function getThemeSetting() {
    if (theme === "dark") {
        theme = "dark";
        localStorage.setItem("theme", theme);
        _html.setAttribute("data-theme", "dark");
        themeToggle.innerText = "to light mode";
    } 
    else if (theme === "light") {
        theme = "light";
        localStorage.setItem("theme", theme);
        _html.setAttribute("data-theme", "light");
        themeToggle.innerText = "to dark mode";
    }

    if (theme !== "dark" && theme !== "light") {
        theme = "light";
        localStorage.setItem("theme", theme);
        _html.setAttribute("data-theme", "light");
        themeToggle.innerText = "to dark mode";
    }

}

function swapThemeSetting() {
    if (theme === "dark") {
        theme = "light";
        localStorage.setItem("theme", theme);
        _html.setAttribute("data-theme", theme);
        themeToggle.innerText = "to dark mode";
    } 
    else {
        theme = "dark";
        localStorage.setItem("theme", theme);
        _html.setAttribute("data-theme", theme);
        themeToggle.innerText = "to light mode";
    }
    
}
// #endregion