function toggleMode() {
    document.body.classList.toggle("light");

    let btn = document.querySelector(".mode");

    if (document.body.classList.contains("light")) {
        btn.textContent = "DARK 🌙";
    } else {
        btn.textContent = "LIGHT 🔆";
    }
}
