let input = document.getElementById("todo-input");
let btn = document.getElementById("todo-btn");
let tasklist = document.getElementById("todo-list");

btn.addEventListener("click", addTask);

input.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        addTask();
    }
});

function addTask() {

    let taskText = input.value.trim();

    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    let li = document.createElement("li");

    let span = document.createElement("span");
    span.innerText = taskText;

    let delBtn = document.createElement("button");
    delBtn.innerText = "Delete";
    delBtn.classList.add("delete-btn");

    span.addEventListener("click", function () {
        span.classList.toggle("complete");
    });

    delBtn.addEventListener("click", function () {
        li.remove();
    });

    li.appendChild(span);
    li.appendChild(delBtn);

    tasklist.appendChild(li);

    input.value = "";
    input.focus();
}