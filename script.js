// wait for HTML page to fully load before running script 
document.addEventListener("DOMContentLoaded", () => {
 
  // retrieve weekly tasks from local storage, or start with empty object if none exists 
  let weeklyTasks = JSON.parse(localStorage.getItem("weeklyTasks")) || {};

  // loop through all elements with class "day" 
  document.querySelectorAll(".day").forEach(dayBlock => {

    const dayName = dayBlock.dataset.day; // get day name from faya attribute 
   
    // grab input box, add button, and task list fro given day 
    const input = dayBlock.querySelector(".task-input");
    const addBtn = dayBlock.querySelector(".add-task");
    const list = dayBlock.querySelector(".task-list");

    // if day doesn't alredy have stored tasks, create empty array
    if (!weeklyTasks[dayName]) weeklyTasks[dayName] = [];

    // render tasks on page for this day
    renderTasks(dayName, list);

    // add a task when "add" button is clicked
    addBtn.addEventListener("click", () => {
      addTask(dayName, input, list);
    });

    // add a task when "enter" is pressed in input box
    input.addEventListener("keydown", e => {
      if (e.key === "Enter") addTask(dayName, input, list);
    });
  });

  // function to add a task for a specific day
  function addTask(day, input, list) {

    const text = input.value.trim(); // get the text from the input box and remove extra spaces
    if (text === "") return; // ignore empty inputs

    // grab time input in same row 
    const timeInput = input.parentElement.querySelector(".task-time");
    const time = timeInput.value || ""; // empty string if no time set
   
    weeklyTasks[day].push({ text, completed: false, time }); // add a new task object to the task array for this day
    input.value = ""; // clear the input box
    timeInput.value = ""; // clear time input
    saveTasks(); // save updated tasks to localStorage
    renderTasks(day, list); // re-render the list of tasks for this day
  }

  // function to render all the tasks for a specific day 
  function renderTasks(day, list) {

    list.innerHTML = ""; // clear previous tasks

    // sort tasks by time 
    weeklyTasks[day].sort((a, b) => a.time.localeCompare(b.time));


    weeklyTasks[day].forEach((task, i) => {
      
      // create a row for each task
      const row = document.createElement("div");
      row.className = "task-row";


      // create a checkbox input for marking task as completed
      const checkbox = document.createElement("input");
      checkbox.type = "checkbox"; // set type to checkbox
      checkbox.checked = task.completed; // set its state based on task.completed
      checkbox.className = "task-checkbox"; // add CSS styling
      
      // when checkbox is clicked, update task.completed 
      checkbox.addEventListener("change", () => {
        weeklyTasks[day][i].completed = checkbox.checked;
        saveTasks(); // save changes 
        renderTasks(day, list); // re-render to update styling (line through) 
      });

      // create a span element to display the task text 
      const span = document.createElement("span");
      span.textContent = task.text; // set the text of the task
      if (task.completed) span.classList.add("completed"); // add a line through when completed

      // create a delete button
      const delBtn = document.createElement("button");
      delBtn.textContent = "Delete"; // button label
      delBtn.className = "delete-btn"; // CSS for styling 
      delBtn.addEventListener("click", () => {
        weeklyTasks[day].splice(i, 1); // removes from array
        saveTasks(); // save updated tasks
        renderTasks(day, list); // re-render the task list 
      });

      // add a checkbox, text, and delete button to list item 
      row.appendChild(checkbox);
      row.appendChild(span);
      row.appendChild(delBtn);

      // add row items to list
      list.appendChild(row);
    });
  }

  //function to save all tasks to localStorage
  function saveTasks() {
    localStorage.setItem("weeklyTasks", JSON.stringify(weeklyTasks));
    // JSON.stringify converts the object to a string for storage
  }
});
