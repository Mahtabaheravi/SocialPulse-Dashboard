let allTodos = [];
let activeTodoFilter = "all";
const todosList = document.querySelector("#todosList");
const totalTodos = document.querySelector("#totalTodos");
const completedTodos = document.querySelector("#completedTodos");
const pendingTodos = document.querySelector("#pendingTodos");
const todoFilterButtons = document.querySelectorAll(".todo-filter-btn");
const todoFilters = document.querySelector(".todo-filters");

//rendering
function createTodoItem(todo) {
  const item = document.createElement("li");
  item.classList.add("todo-item");
  const title = document.createElement("span");
  title.textContent = todo.title;
  const badge = document.createElement("span");
  badge.classList.add("badge", todo.completed ? "completed" : "pending");
  badge.textContent = todo.completed ? "Completed" : "Pending";
  item.append(title, badge);
  return item;
}
function renderTodos(todos) {
  todosList.innerHTML = "";
  if (todos.length === 0) {
    const emptyItem = document.createElement("li");
    emptyItem.classList.add("empty-message");
    emptyItem.textContent = "No tasks found";
    todosList.append(emptyItem);
    return;
  }
  todos.forEach((todo) => todosList.append(createTodoItem(todo)));
}

//counters
function renderTodoStats() {
  const completedCount = allTodos.filter((todo) => todo.completed).length;
  totalTodos.textContent = allTodos.length;
  completedTodos.textContent = completedCount;
  pendingTodos.textContent = allTodos.length - completedCount;
}

//filtering
function getFilteredTodos() {
  if (activeTodoFilter === "completed") {
    return allTodos.filter((todo) => todo.completed);
  }
  if (activeTodoFilter === "pending") {
    return allTodos.filter((todo) => !todo.completed);
  }
  return allTodos;
}
function applyTodoFilter(filterName) {
  activeTodoFilter = filterName;
  todoFilterButtons.forEach((button) => {
    button.classList.toggle("active", button.dataset.filter === filterName);
  });
  renderTodos(getFilteredTodos());
}

//loading data
async function loadTodos() {
  clearError();
  toggleLoader(true);
  try {
    allTodos = await fetchTodos();
    renderTodoStats();
    renderTodos(getFilteredTodos());
  } catch (error) {
    renderError("Could not load tasks. Please try again");
  } finally {
    toggleLoader(false);
  }
}

//events
function initTodos() {
  todoFilters.addEventListener("click", (event) => {
    const button = event.target.closest(".todo-filter-btn");
    if (button) applyTodoFilter(button.dataset.filter);
  });
  loadTodos();
}