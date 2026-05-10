
let countDisplay = document.getElementById("count");
let increaseBtn = document.getElementById("increase");
let decreaseBtn = document.getElementById("decrease");
let resetBtn = document.getElementById("reset");
let input = document.getElementById("customInput");
let addCustomBtn = document.getElementById("addCustom");
let count = Number(localStorage.getItem("count")) || 0;

function updateColor() {
    if (count > 0) {

        countDisplay.style.color = "green";
    }
    else if (count < 0) {
        countDisplay.style.color = "red";
    }

    else  {
        countDisplay.style.color = "black";
    }
}

function updateDisplay() {
    countDisplay.textContent = count;
    updateColor();
    localStorage.setItem("count", count);
}

increaseBtn.addEventListener("click", function() {
    count++;
    updateDisplay();
});

decreaseBtn.addEventListener("click", function() {
    count--;
    updateDisplay();
});

resetBtn.addEventListener("click", function() {
    count = 0;
     updateDisplay();
});

addCustomBtn.addEventListener("click", function() {
    let value = Number(input.value);
    count += value;
    updateDisplay();
});

input.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        addCustomBtn.click();
    }
});

updateDisplay();





