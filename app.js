let count = 0;

let countDisplay = document.getElementById("count");
let increaseBtn = document.getElementById("increase");
let decreaseBtn = document.getElementById("decrease");
let resetBtn = document.getElementById("reset");
let input = document.getElementById("customInput");
let addCustomBtn = document.getElementById("addCustom");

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

increaseBtn.addEventListener("click", function() {
    count++;
    countDisplay.textContent = count;
    updateColor();
});

decreaseBtn.addEventListener("click", function() {
    count--;
    countDisplay.textContent = count;
    updateColor();
});

resetBtn.addEventListener("click", function() {
    count = 0;
    countDisplay.textContent = count;
    updateColor();
});

addCustomBtn.addEventListener("click", function() {
    let value = Number(input.value);
    count += value;
    countDisplay.textContent = count;
    updateColor();
});

input.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        addCustomBtn.click();
    }
});





