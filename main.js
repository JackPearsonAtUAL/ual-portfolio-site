//----------------------------
// #region Variables

// Accessibility Toggle
const accessibilityToggle = document.getElementById("accessibility-toggle");
const accessibilityMenu = document.getElementById("accessibility-menu");
const accessibilityIcons = ["images/accessibility-icon.png", "images/close-icon.png"];
const accessibilityToggleImg = document.getElementById("accessibility-toggle-img");
const accessibilityClose = document.getElementById("accessibility-close");

// Font Options
const fontOptions = document.getElementById("font-family-selector");

// Theme Toggle 
let theme = localStorage.getItem("theme");
const themeToggle = document.getElementById("theme-toggle");
const _html = document.querySelector("html");

// #endregion

//----------------------------
// #region Event Listeners
accessibilityToggle.addEventListener("click", toggleAccessibilityMenu);
accessibilityClose.addEventListener("click", toggleAccessibilityMenu);

themeToggle.addEventListener("click", swapThemeSetting);

// #endregion

//----------------------------
// #region Live Loop

getThemeSetting();
// #endregion

//----------------------------
// #region Functions

function toggleAccessibilityMenu(){
    if (accessibilityMenu.style.display === "block") {
        accessibilityMenu.style.display = "none";
        accessibilityToggleImg.src = accessibilityIcons[0];
    } 
    else {
        accessibilityMenu.style.display = "block";
        accessibilityToggleImg.src = accessibilityIcons[1];
    }
}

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