
const themeButton = document.getElementById("theme-button");

// Check if dark mode was previously selected
if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark-mode");
    themeButton.textContent = "Light Mode";
}

// Change the theme when the button is clicked
themeButton.addEventListener("click", function () {

    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {

        themeButton.textContent = "Light Mode";
        localStorage.setItem("theme", "dark");

    } else {

        themeButton.textContent = "Dark Mode";
        localStorage.setItem("theme", "light");

    }
});
