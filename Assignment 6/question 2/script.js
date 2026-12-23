
let total = 0;
let completed = 0;

function addTask() {

    let input = document.getElementById("taskInput");

    let task = input.value.trim();

    if (task === "") {
        alert("Please enter a task!");
        return;
    }

    let taskList = document.getElementById("taskList");

 
    let div = document.createElement("div");

    div.className = "task-item";

    let checkbox = document.createElement("input");

    checkbox.type = "checkbox";

    let span = document.createElement("span");

    span.innerText = task;

    checkbox.onchange = function() {

        if (checkbox.checked) {
            span.classList.add("completed");
            completed++;
        }
        else {
            span.classList.remove("completed");
            completed--;
        }

        updateCount();
    };

    let button = document.createElement("button");

    button.innerText = "Delete";

    button.className = "btn btn-danger btn-sm";

    button.onclick = function() {

        if (checkbox.checked) {
            completed--;
        }

        div.remove();

        total--;

        updateCount();
    };

    div.appendChild(checkbox);
    div.appendChild(span);
    div.appendChild(button);

    taskList.appendChild(div);

    total++;

    updateCount();

    input.value = "";
}

function updateCount() {

    document.getElementById("total").innerText = total;

    document.getElementById("completed").innerText = completed;

}
