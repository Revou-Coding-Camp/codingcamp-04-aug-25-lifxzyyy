let todos = [];

function addTodo() {
  const task = document.getElementById("taskInput").value.trim();
  const dueDate = document.getElementById("dateInput").value;

  if (!task || !dueDate) {
    alert("Tolong isi task dan tanggal");
    return;
  }

  const today = new Date().toISOString().split("T")[0];
  let status = dueDate < today ? "Expired" : "Pending";

  todos.push({ task, dueDate, status });
  document.getElementById("taskInput").value = "";
  document.getElementById("dateInput").value = "";
  renderTodos(todos);
}

function renderTodos(list) {
  const tbody = document.getElementById("todoTableBody");
  tbody.innerHTML = "";

  list.forEach((todo, index) => {
    let actionButtons = "";

    if (todo.status === "Pending") {
      actionButtons = `
          <button class="btn-action btn-done" onclick="markDone(${index})">Done</button>
          <button class="btn-action btn-cancel" onclick="markCancel(${index})">Cancel</button>
        `;
    }

    const row = `<tr>
        <td>
         <div class="task-wrapper">
          <button class="btn-delete" onclick="deleteTask(${index})">
            <i class="fas fa-trash"></i>
          </button>
          <div class="task-text">${todo.task}</div>
         </div></td>
        <td>${todo.dueDate}</td>
        <td><span class="status-${todo.status.toLowerCase()}">${
      todo.status
    }</span>
        </td>
        <td>${actionButtons}</td>
      </tr>`;
    tbody.innerHTML += row;
  });
}

function markDone(index) {
  todos[index].status = "Finished";
  renderTodos(todos);
}

function markCancel(index) {
  todos[index].status = "Canceled";
  renderTodos(todos);
}

function deleteAll() {
  todos = [];
  renderTodos(todos);
}

function filterDone() {
  const filtered = todos.filter((todo) => todo.status === "Finished");
  renderTodos(filtered);
}

function showAll() {
  renderTodos(todos);
}

function deleteTask(index) {
  todos.splice(index, 1);
  renderTodos(todos);
}
function applyFilter(option) {
  let filteredTodos = [...todos];

  switch (option) {
    case "latest":
      filteredTodos.sort((a, b) => new Date(b.dueDate) - new Date(a.dueDate));
      break;

    case "oldest":
      filteredTodos.sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate));
      break;

    case "done":
      filteredTodos = filteredTodos.filter(
        (todo) => todo.status === "Finished"
      );
      break;

    case "canceled":
      filteredTodos = filteredTodos.filter(
        (todo) => todo.status === "Canceled"
      );
      break;

    case "late":
      filteredTodos = filteredTodos.filter((todo) => todo.status === "Expired");
      break;

    default:
      break;
  }

  renderTodos(filteredTodos);
}
