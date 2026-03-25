const increaseButton = document.querySelector(".counter__button--increase");
const decreaseButton = document.querySelector(".counter__button--decrease");
const counterValue = document.querySelector(".counter__value");
const resetButton = document.querySelector(".counter__reset-button");
const counter = document.querySelector(".counter");

// Function to update background
function updateBackground(value) {
    if (value >= 5) {
        counter.classList.add("dark-bg");
    } else {
        counter.classList.remove("dark-bg");
    }
}

// Reset
resetButton.addEventListener("click", function () {
    counterValue.textContent = 0;
    updateBackground(0);
});

// Increase
increaseButton.addEventListener("click", function () {
    const currentValue = +counterValue.textContent;
    const newValue = currentValue + 1;

    counterValue.textContent = newValue;
    updateBackground(newValue);
});

// Decrease
decreaseButton.addEventListener("click", function () {
    let currentValue = +counterValue.textContent;
    let newValue = currentValue - 1;

    if (newValue < 0) newValue = 0;

    counterValue.textContent = newValue;
    updateBackground(newValue);
});