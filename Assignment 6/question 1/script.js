let counter = 0;

let display = document.getElementById("count");

function updateCounter() {

    display.innerHTML = counter;

    if (counter > 0) {
        display.style.color = "green";
    }
    else if (counter < 0) {
        display.style.color = "red";
    }
    else {
        display.style.color = "black";
    }

}

function increment() {
    counter++;
    updateCounter();
}

function decrement() {
    counter--;
    updateCounter();
}

function reset() {
    counter = 0;
    updateCounter();
}
