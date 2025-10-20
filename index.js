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

  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    li.textContent = task;

    //drag & drop
    li.draggable = true;
    li.dataset.index = index;
    li.addEventListener("dragstart", handleDragStart);
    li.addEventListener("dragover", handleDragOver);
    li.addEventListener("dragleave", handleDragLeave);
    li.addEventListener("drop", handleDrop);
    li.addEventListener("dragend", handleDragEnd);

    taskList.appendChild(li);
    const removeButton = document.createElement("button");
    removeButton.classList.add("removeTaskButton");
    removeButton.textContent = "×";
    removeButton.addEventListener("click", () => removeTask(task));
    li.appendChild(removeButton);
  });
}

let dragSrcIndex = null;

function handleDragStart() {
  dragSrcIndex = Number(this.dataset.index);
  this.classList.add("dragging");
}

function handleDragOver(e) {
  e.preventDefault();
  this.classList.add("drag-over");
  e.dataTransfer.dropEffect = "move";
}

function handleDragLeave() {
  this.classList.remove("drag-over");
}

function handleDrop(e) {
  e.preventDefault();
  this.classList.remove("drag-over");
  const dropIndex = Number(this.dataset.index);
  if (dragSrcIndex !== null && dropIndex !== null) {
    const [removed] = tasks.splice(dragSrcIndex, 1);
    tasks.splice(dropIndex, 0, removed);
    localStorage.setItem("task", JSON.stringify(tasks));
    displayTasks();
    editTaskName();
  }
}

function handleDragEnd() {
  this.classList.remove("dragging");
  document.querySelectorAll("#taskList .drag-over").forEach((item) => {
    item.classList.remove("drag-over");
  });
}

function editTaskName() {
  const taskItems = document.querySelectorAll("#taskList li");
  taskItems.forEach((item) => {
    item.addEventListener("dblclick", () => {
      console.log("clicked");
      const newTaskName = prompt(
        "Edit task name:",
        item.firstChild.textContent
      );
      if (newTaskName && newTaskName.trim() !== "") {
        const index = tasks.indexOf(item.firstChild.textContent);
        if (index > -1) {
          tasks[index] = newTaskName;
          localStorage.setItem("task", JSON.stringify(tasks));
          displayTasks();
          alert("Task updated!");
        }
      }
    });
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
editTaskName();
