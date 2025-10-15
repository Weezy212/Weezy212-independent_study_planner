// Get page elements
const taskInput = document.getElementById("task-input");
const addTaskButton = document.getElementById("add-task");
const taskList = document.getElementById("task-list");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let selectedTaskIndex = null; // tracks which task is selected

renderTasks();

// --- ADD TASK (button or Enter) ---
addTaskButton.addEventListener("click", addTask);
taskInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") addTask();
});

function addTask() {
  const taskText = taskInput.value.trim();
  if (taskText === "") return;

  tasks.push({ text: taskText, completed: false });
  taskInput.value = "";
  saveTasks();
  renderTasks();
}

// --- RENDER TASKS ---
function renderTasks() {
  taskList.innerHTML = "";

  tasks.forEach((task, index) => {
    const li = document.createElement("li");

    // Checkbox
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.completed;
    checkbox.className = "task-checkbox";

    checkbox.addEventListener("change", (e) => {
      tasks[index].completed = e.target.checked;
      saveTasks();
      renderTasks();
    });

    // Task text
    const span = document.createElement("span");
    span.textContent = task.text;
    span.className = "task-text";
    if (task.completed) span.classList.add("completed");

    // Select/highlight when clicked
    span.addEventListener("click", () => {
      selectedTaskIndex = index;
      updateSelection();
    });

    // Delete button
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.className = "delete-btn";
    deleteBtn.addEventListener("click", (event) => {
      event.stopPropagation(); // don't select the task when deleting
      tasks.splice(index, 1);
      // If we removed the selected item, clear selection or adjust it
      if (selectedTaskIndex === index) selectedTaskIndex = null;
      else if (selectedTaskIndex > index) selectedTaskIndex--;
      saveTasks();
      renderTasks();
    });

    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(deleteBtn);
    taskList.appendChild(li);
  });

  updateSelection(); // ensure visual selection state stays correct after re-render
}

// --- DELETE SELECTED TASK ON DELETE OR BACKSPACE ---
document.addEventListener("keydown", (event) => {
    // Only trigger if a task is selected AND we're not typing in the input box
    if (
      (event.key === "Delete" || event.key === "Backspace") &&
      selectedTaskIndex !== null &&
      document.activeElement !== taskInput
    ) {
      event.preventDefault(); // stops browser from doing its default delete
      tasks.splice(selectedTaskIndex, 1);
      selectedTaskIndex = null;
      saveTasks();
      renderTasks();
    }
  });

// --- UPDATE VISUAL SELECTION ---
function updateSelection() {
  const allSpans = document.querySelectorAll(".task-text");
  allSpans.forEach((el, i) => {
    if (i === selectedTaskIndex) el.classList.add("selected");
    else el.classList.remove("selected");
  });
}

// --- SAVE TO LOCAL STORAGE ---
function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}
