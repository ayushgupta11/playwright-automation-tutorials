const initialTasks = [
  {
    title: "Verify MCP screenshot handoff",
    priority: "ready",
    owner: "QA Guild",
  },
  {
    title: "Document isolated browser profile demo",
    priority: "review",
    owner: "Release Captain",
  },
  {
    title: "Align KT prompts with safe production guardrails",
    priority: "blocker",
    owner: "Ayush Gupta",
  },
  {
    title: "Prepare live todo walkthrough",
    priority: "ready",
    owner: "QA Guild",
  },
];

const labels = {
  blocker: "Blocker",
  ready: "Ready for demo",
  review: "Needs review",
};

const state = {
  tasks: [...initialTasks],
  filter: "all",
};

const list = document.querySelector("[data-testid='task-list']");
const blockerCount = document.querySelector("[data-testid='blocker-count']");
const readyCount = document.querySelector("[data-testid='ready-count']");
const reviewCount = document.querySelector("[data-testid='review-count']");
const form = document.querySelector("#task-form");
const filterButtons = [...document.querySelectorAll(".filter")];

const countBy = (priority) => state.tasks.filter((task) => task.priority === priority).length;

const renderCounts = () => {
  blockerCount.textContent = String(countBy("blocker"));
  readyCount.textContent = String(countBy("ready"));
  reviewCount.textContent = String(countBy("review"));
};

const renderTasks = () => {
  const visibleTasks =
    state.filter === "all"
      ? state.tasks
      : state.tasks.filter((task) => task.priority === state.filter);

  list.innerHTML = "";

  visibleTasks.forEach((task) => {
    const item = document.createElement("li");
    item.className = "task-card";
    item.innerHTML = `
      <header>
        <strong>${task.title}</strong>
        <span class="badge ${task.priority}">${labels[task.priority]}</span>
      </header>
      <p class="meta">Owner: ${task.owner}</p>
    `;
    list.appendChild(item);
  });
};

const render = () => {
  filterButtons.forEach((button) => {
    button.classList.toggle("is-active", button.dataset.filter === state.filter);
  });
  renderCounts();
  renderTasks();
};

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    state.filter = button.dataset.filter;
    render();
  });
});

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const data = new FormData(form);
  const title = String(data.get("title") ?? "").trim();
  const priority = String(data.get("priority") ?? "ready");
  const owner = String(data.get("owner") ?? "QA Guild");

  if (!title) {
    document.querySelector("#task-title")?.focus();
    return;
  }

  state.tasks.unshift({ title, priority, owner });
  state.filter = "all";
  form.reset();
  document.querySelector("#task-priority").value = "ready";
  document.querySelector("#task-owner").value = "Ayush Gupta";
  render();
});

render();

