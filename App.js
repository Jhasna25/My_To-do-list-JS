// selecting elements
const taskInput = document.getElementById("task-input");
const addBtn = document.getElementById("add-btn");
const taskList = document.getElementById("task-list");
const clearAll = document.getElementById("clear-btn");

// add task
addBtn.addEventListener("click", () => {
    const taskText = taskInput.value.trim();

    // for empty input
    if (taskText === "") {
        alert("Please Enter Input Field");
        return;
    }

    // New element (create item list)
    const li = document.createElement("li");
    li.classList.add("taskItem");


    // create task text
    const span = document.createElement("span");
    span.textContent = taskText;
    li.appendChild(span);

    // create delete button
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "X";
    deleteBtn.classList.add("delete-btn");
    li.appendChild(deleteBtn);

    // Add to list
    taskList.appendChild(li);

    // clear input
    taskInput.value = "";

    // Toggle completed task
    span.addEventListener ("click", () => {
        li.classList.toggle("completed");
    });

    // Deletion of task
    deleteBtn.addEventListener ("click", () => {
        li.remove();
    });
});

// For Clear ALl
clearAll.addEventListener ('click', () => {
    taskList.innerHTML = "";
})

// Allowing ENTER key to add task
taskInput.addEventListener ("keypress", (e) => {
    if (e.key === "Enter") {
        addBtn.click();
    }
});