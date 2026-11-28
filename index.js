document.addEventListener("DOMContentLoaded", () => {
    const title = document.querySelector("title");
    const message = document.querySelector(".message");
    const paragraph = document.querySelector("p");

    if (title) title.textContent = "MERN Stack";
    if (message) message.textContent = "Welcome to MERN Stack Project";

    const box = document.getElementById("mybox");
    if (box) {
        box.innerHTML = "<h2>Welcome to MERN Stack</h2>";
    }

    const highlight = document.getElementById("myhighlight") || document.getElementById("myHighlight");
    if (highlight) {
        highlight.classList.add("highlight");
    }
});
