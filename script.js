
const openBtn = document.getElementById("openBtn");
const envelope = document.getElementById("envelope");

let isOpen = false;

openBtn.addEventListener("click", () => {

    if (!isOpen) {
        envelope.classList.add("open");
        openBtn.textContent = "Close letter ✉";
        isOpen = true;
    } else {
        envelope.classList.remove("open");
        openBtn.textContent = "Open your letter ✉";
        isOpen = false;
    }

});
