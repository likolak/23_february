const card = document.getElementById("card");
const typedText = document.getElementById("typedText");
const countdown = document.getElementById("countdown");

const text = `23 февраля
Нет ничего лучше, чем быть с тобою рядом.
Ты мое солнышко. Моя радость.
С 23 февраля,
главнокомандующий моего сердца.

От Томочки ❤️`;

let index = 0;

function typeWriter() {
    if (index < text.length) {
        typedText.innerHTML += text.charAt(index);
        index++;
        setTimeout(typeWriter, 35);
    }
}

typeWriter();

card.addEventListener("click", () => {
    card.classList.toggle("flipped");
    if (card.classList.contains("flipped")) {
        setTimeout(() => {
            countdown.style.opacity = 1;
        }, 800);
    }
});

const dembelDate = new Date("2026-07-03");

function updateCountdown() {
    const now = new Date();
    const difference = dembelDate - now;
    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    countdown.innerHTML = `
        <div class="number">${days}</div>
        <div class="small">дней осталось💙</div>
    `;
}

updateCountdown();
setInterval(updateCountdown, 1000);