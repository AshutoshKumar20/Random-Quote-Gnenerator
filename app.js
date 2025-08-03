const quotes = [
    "Believe in yourself.",
    "Stay hungry. Stay foolish.",
    "The only limit is your mind.",
    "Push through the pain.",
    "Success is no accident."
];

const btn = document.getElementById("genBtn");
const quoteDisplay = document.getElementById("quote");

btn.addEventListener("click", () => {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    quoteDisplay.innerText = quotes[randomIndex];

    quoteDisplay.classList.remove("fadeIn");
    void quoteDisplay.offsetWidth;
    quoteDisplay.classList.add("fadeIn");
});