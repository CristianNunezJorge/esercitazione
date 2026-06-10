document.getElementById("toggle-tema").addEventListener("click", function() {
    document.body.classList.toggle("dark");
    this.textContent = document.body.classList.contains("dark") ? "Tema chiaro" : "Tema scuro";
});