/* =========================================================
   Yogesh Rawal - CET138 Full Stack Development ePortfolio
   ========================================================= */

// 1. Typing animation in Hero
const phrases = [
  "Full Stack Development ePortfolio",
  "HTML5 • CSS3 • Bootstrap 5 • JavaScript",
  "Building Clean, Responsive Web Apps"
];
let pIdx = 0, cIdx = 0, deleting = false;
const typingEl = document.getElementById("typing-text");

function typeLoop() {
  const current = phrases[pIdx];
  if (!deleting) {
    typingEl.textContent = current.slice(0, ++cIdx);
    if (cIdx === current.length) {
      deleting = true;
      setTimeout(typeLoop, 1600);
      return;
    }
  } else {
    typingEl.textContent = current.slice(0, --cIdx);
    if (cIdx === 0) {
      deleting = false;
      pIdx = (pIdx + 1) % phrases.length;
    }
  }
  setTimeout(typeLoop, deleting ? 35 : 65);
}
typeLoop();

// 2. Scroll progress bar & Reveal on scroll
const progressBar = document.getElementById("scroll-progress");
window.addEventListener("scroll", () => {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  progressBar.style.width = `${(scrollTop / docHeight) * 100}%`;
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add("visible");
  });
}, { threshold: 0.1 });

document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

// 3. Dark / Light Theme Toggle
const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");
themeToggle.addEventListener("click", () => {
  const html = document.documentElement;
  const next = html.getAttribute("data-theme") === "dark" ? "light" : "dark";
  html.setAttribute("data-theme", next);
  themeIcon.className = next === "dark" ? "bi bi-moon-stars-fill" : "bi bi-sun-fill";
});

// 5. Section 1: Full Stack Request Flow Simulator
function simulateFlow(method) {
  const nodes = ["node-client", "node-server", "node-db"];
  const output = document.getElementById("flowOutput");
  nodes.forEach(id => document.getElementById(id).classList.remove("active"));

  const payload = method === "GET"
    ? `HTTP/1.1 200 OK\nContent-Type: application/json\n\n{ "status": "success", "projects": ["ePortfolio", "WeAreCars", "TaskManager"] }`
    : `HTTP/1.1 201 Created\nContent-Type: application/json\n\n{ "status": "saved", "message": "Contact record stored in database" }`;

  output.textContent = `[1/3] Browser sends ${method} request to /api/...`;
  document.getElementById("node-client").classList.add("active");

  setTimeout(() => {
    output.textContent += `\n[2/3] Server validates ${method} route and queries database...`;
    document.getElementById("node-server").classList.add("active");
  }, 550);

  setTimeout(() => {
    output.textContent += `\n[3/3] Database responds. Returning JSON:\n\n${payload}`;
    document.getElementById("node-db").classList.add("active");
  }, 1150);
}

// 6. Section 2: HTML Form Validation Demo
document.getElementById("demoHtmlForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("hName").value.trim();
  const email = document.getElementById("hEmail").value.trim();
  const role = document.getElementById("hRole").value;
  const fb = document.getElementById("htmlFormFeedback");

  if (!name || !email.includes("@")) {
    fb.innerHTML = `<span class="text-danger"><i class="bi bi-exclamation-circle me-1"></i>Please enter a valid name and email address.</span>`;
    return;
  }
  fb.innerHTML = `<span class="text-teal"><i class="bi bi-check-circle me-1"></i>Validated! Ready to send application for <strong>${name}</strong> (${role}).</span>`;
});

// 7. Section 3: CSS Flexbox & Animation Lab
const flexPlayground = document.getElementById("flexPlayground");
const flexJustify = document.getElementById("flexJustify");
const flexGap = document.getElementById("flexGap");
const gapVal = document.getElementById("gapVal");
const toggleAnim = document.getElementById("toggleAnim");
const cssCodePreview = document.getElementById("cssCodePreview");

function updateFlexLab() {
  const j = flexJustify.value;
  const g = flexGap.value;
  flexPlayground.style.justifyContent = j;
  flexPlayground.style.gap = g + "px";
  gapVal.textContent = g;
  cssCodePreview.textContent = `.container {\n  display: flex;\n  justify-content: ${j};\n  align-items: center;\n  gap: ${g}px;\n}`;
}
flexJustify.addEventListener("change", updateFlexLab);
flexGap.addEventListener("input", updateFlexLab);
toggleAnim.addEventListener("change", () => {
  document.querySelectorAll(".demo-box").forEach(box => {
    box.classList.toggle("animated-box", toggleAnim.checked);
  });
});

// 8. Section 4: Bootstrap Grid Sandbox
function setGridCols(cols) {
  document.querySelectorAll("#bsGridDemo .bs-item").forEach(el => {
    el.className = `col-${cols} bs-item`;
  });
  document.querySelectorAll("#bootstrap-sec .btn-group .btn").forEach(btn => {
    btn.classList.toggle("active", btn.textContent.includes(`col-${cols}`));
  });
}

// 9. Section 5: JavaScript Counter
let count = 0;
const counterVal = document.getElementById("counterVal");
document.getElementById("btnInc").addEventListener("click", () => { counterVal.textContent = ++count; });
document.getElementById("btnDec").addEventListener("click", () => { counterVal.textContent = --count; });
document.getElementById("btnReset").addEventListener("click", () => { count = 0; counterVal.textContent = count; });

// 10. Section 5: Dynamic Task Manager with localStorage
const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");

let tasks = JSON.parse(localStorage.getItem("yogesh_tasks")) || [
  { text: "Review CET138 Full Stack concepts", done: true },
  { text: "Build responsive Bootstrap 5 layout", done: false }
];

function renderTasks() {
  taskList.innerHTML = "";
  tasks.forEach((t, i) => {
    const li = document.createElement("li");
    li.className = "list-group-item";
    li.innerHTML = `
      <span role="button" class="${t.done ? 'task-done' : ''}" onclick="toggleTask(${i})">
        <i class="bi ${t.done ? 'bi-check-circle-fill text-teal' : 'bi-circle'} me-2"></i>${t.text}
      </span>
      <button class="btn btn-sm btn-outline-danger py-0 px-2" onclick="deleteTask(${i})">&times;</button>
    `;
    taskList.appendChild(li);
  });
  localStorage.setItem("yogesh_tasks", JSON.stringify(tasks));
}

function toggleTask(i) {
  tasks[i].done = !tasks[i].done;
  renderTasks();
}

function deleteTask(i) {
  tasks.splice(i, 1);
  renderTasks();
}

addTaskBtn.addEventListener("click", () => {
  const val = taskInput.value.trim();
  if (!val) return;
  tasks.push({ text: val, done: false });
  taskInput.value = "";
  renderTasks();
});

taskInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") addTaskBtn.click();
});

renderTasks();
