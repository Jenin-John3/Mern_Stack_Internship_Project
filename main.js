document.addEventListener("DOMContentLoaded", () => {
    let count = 100;

    const button = document.getElementById("mybutton");

    if (button) {
        button.addEventListener("click", function () {
            count++;

            for (let i = 1; i <= 5; i++) {
                const counterEl = document.getElementById("count" + i);
                if (counterEl) {
                    counterEl.textContent = count;
                }
            }
        });
    }
});
