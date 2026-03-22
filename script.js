// ── Element references ──
const taskInput   = document.getElementById("taskInput");
const addBtn      = document.getElementById("addBtn");
const taskList    = document.getElementById("taskList");
const emptyMsg    = document.getElementById("emptyMessage");

// ── Update the empty-state message visibility ──
function updateEmptyMessage() {
  emptyMsg.style.display = taskList.children.length === 0 ? "block" : "none";
}

// ── Create and append a new task item ──
function addTask() {
  const text = taskInput.value.trim();
  if (!text) return;

  const li = document.createElement("li");
  li.className = "task-item";

  // Checkbox — marks task as completed
  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.addEventListener("change", () => {
    li.classList.toggle("completed", checkbox.checked);
  });

  // Task label
  const span = document.createElement("span");
  span.className = "task-text";
  span.textContent = text;

  // Delete button
  const deleteBtn = document.createElement("button");
  deleteBtn.className = "delete-btn";
  deleteBtn.textContent = "x";
  deleteBtn.title = "Delete task";
  deleteBtn.addEventListener("click", () => {
    li.remove();
    updateEmptyMessage();
  });

  li.appendChild(checkbox);
  li.appendChild(span);
  li.appendChild(deleteBtn);
  taskList.appendChild(li);

  taskInput.value = "";
  taskInput.focus();
  updateEmptyMessage();
}

// ── Event listeners ──
addBtn.addEventListener("click", addTask);

taskInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") addTask();
});

// ── Initial state ──
updateEmptyMessage();
