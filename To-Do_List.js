const input = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const filterBtns = document.querySelectorAll(".filters button");
const empty = document.getElementById("empty");

const totalEl = document.getElementById("total");
const activeEl = document.getElementById("active");
const doneEl = document.getElementById("done");
const progressBar = document.getElementById("progressBar");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let filter = "all";

function save() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function render() {
  taskList.innerHTML = "";

  const filtered = tasks.filter(t => {
    if (filter === "active") return !t.completed;
    if (filter === "completed") return t.completed;
    return true;
  });

  filtered.forEach(task => {
    const li = document.createElement("li");
    if (task.completed) li.classList.add("completed");

    li.innerHTML = `
      <span>${task.text}</span>
      <div>
        <button onclick="toggle(${task.id})">✔</button>
        <button onclick="removeTask(${task.id})">🗑</button>
      </div>
    `;
    taskList.appendChild(li);
  });

  empty.style.display = filtered.length ? "none" : "block";

  const total = tasks.length;
  const done = tasks.filter(t => t.completed).length;
  const active = total - done;

  totalEl.textContent = total;
  activeEl.textContent = active;
  doneEl.textContent = done;
  progressBar.style.width = total ? (done / total) * 100 + "%" : "0%";
}

addBtn.onclick = () => {
  if (!input.value.trim()) return;
  tasks.unshift({ id: Date.now(), text: input.value, completed: false });
  input.value = "";
  save();
  render();
};

function toggle(id) {
  tasks = tasks.map(t =>
    t.id === id ? { ...t, completed: !t.completed } : t
  );
  save();
  render();
}

function removeTask(id) {
  tasks = tasks.filter(t => t.id !== id);
  save();
  render();
}

filterBtns.forEach(btn => {
  btn.onclick = () => {
    filterBtns.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    filter = btn.dataset.filter;
    render();
  };
});

render();