const title = document.querySelector("title");
const message = document.querySelector(".message");
const paragraph = document.querySelector("p");

title.textContent = "MERN Stack";

const box = document.getElementById("mybox");
box.innerHTML = ("<h2>Welcome to MERN Stack</h2>")

const button = document.getElementById("mybutton");

button.addEventListener("click", function () {
    alert("Button Clicked");
});

const highlight = document.getElementById("myhighlight");
highlight.classList.add("highlight");