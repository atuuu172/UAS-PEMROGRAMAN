const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");
const totalTask = document.getElementById("totalTask");
const doneTask = document.getElementById("doneTask");

let tasks = [];

addTaskBtn.addEventListener("click", function () {
  const taskName = taskInput.value.trim();

  if (taskName === "") {
    alert("Nama tugas tidak boleh kosong!");
    return;
  }

  tasks.push({
    name: taskName,
    done: false
  });

  taskInput.value = "";
  renderTasks();
});

function renderTasks() {
  taskList.innerHTML = "";

  tasks.forEach((task, index) => {
    const li = document.createElement("li");

    const span = document.createElement("span");
    span.textContent = task.name;
    span.style.cursor = "pointer";

    if (task.done) {
      span.style.textDecoration = "line-through";
      span.style.opacity = "0.6";
    }

    // ⬅️ INI YANG MENANDAI SELESAI
    span.addEventListener("click", function () {
      task.done = !task.done;
      renderTasks();
    });

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Hapus";
    deleteBtn.style.marginLeft = "10px";

    deleteBtn.addEventListener("click", function () {
      tasks.splice(index, 1);
      renderTasks();
    });

    li.appendChild(span);
    li.appendChild(deleteBtn);
    taskList.appendChild(li);
  });

  totalTask.textContent = tasks.length;
  doneTask.textContent = tasks.filter(t => t.done).length;
}
