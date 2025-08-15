const btn = document.getElementById("addTaskButton");
const input = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const removeTaskButtons = document.getElementsByClassName("removeTaskButton");

//helpers
const tasks = JSON.parse(localStorage.getItem("task")) || [];

function addTask() {
  if (input.value.trim() === "") {
    alert("Please enter a task.");
    return;
  }
  tasks.push(input.value);
  localStorage.setItem("task", JSON.stringify(tasks));
  input.value = "";
  alert("Task added!");
}

function displayTasks() {
  taskList.innerHTML = "";
  tasks.forEach((task) => {
    const li = document.createElement("li");
    li.textContent = task;
    taskList.appendChild(li);
    const removeButton = document.createElement("button");
    removeButton.classList.add("removeTaskButton");
    removeButton.textContent = "×";
    removeButton.addEventListener("click", () => removeTask(task));
    li.appendChild(removeButton);
  });
}

function removeTask(task) {
  const index = tasks.indexOf(task);
  if (index > -1) {
    tasks.splice(index, 1);
    localStorage.setItem("task", JSON.stringify(tasks));
    displayTasks();
    alert("Task removed!");
  }
}

btn.addEventListener("click", addTask);
displayTasks();
