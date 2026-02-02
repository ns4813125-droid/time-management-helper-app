let seconds = 0;
let totalSeconds = 0;
let timerInterval = null;
let targetSeconds = 0;
let targetReached = false;

const timerEl = document.getElementById("timer");
const startBtn = document.getElementById("startBtn");
const stopBtn = document.getElementById("stopBtn");
const resetBtn = document.getElementById("resetBtn");
const historyBtn = document.getElementById("historyBtn");
const historyPanel = document.getElementById("historyPanel");
const recentHistoryEl = document.getElementById("recentHistory");
const oldHistoryEl = document.getElementById("oldHistory");
const clearHistoryBtn = document.getElementById("clearHistoryBtn");
const congratsEl = document.getElementById("congrats");
const totalTimeEl = document.getElementById("totalTime");

let historyData = JSON.parse(localStorage.getItem("historyData") || "[]");
let savedTotal = localStorage.getItem("totalSeconds");

if (savedTotal) {
  totalSeconds = parseInt(savedTotal, 10);
  updateTotal();
}

renderHistory();

function formatTime(sec) {
  let h = String(Math.floor(sec / 3600)).padStart(2, "0");
  let m = String(Math.floor((sec % 3600) / 60)).padStart(2, "0");
  let s = String(sec % 60).padStart(2, "0");
  return `${h}:${m}:${s}`;
}

function updateTotal() {
  totalTimeEl.innerText = "Total Today: " + formatTime(totalSeconds);
}

function renderHistory() {
  recentHistoryEl.innerHTML = "";
  oldHistoryEl.innerHTML = "";

  historyData.forEach((item, index) => {
    const li = document.createElement("li");
    li.innerText = `${item.subject} - ${item.time} (${item.date})`;

    if (index < 5) recentHistoryEl.appendChild(li);
    else oldHistoryEl.appendChild(li);
  });
}

startBtn.onclick = () => {
  if (timerInterval) return;

  const targetMin = parseInt(document.getElementById("targetInput").value, 10);
  targetSeconds = targetMin ? targetMin * 60 : 0;
  targetReached = false;
  congratsEl.classList.add("hidden");

  timerInterval = setInterval(() => {
    seconds++;
    timerEl.innerText = formatTime(seconds);

    if (targetSeconds > 0 && seconds >= targetSeconds && !targetReached) {
      targetReached = true;
      congratsEl.classList.remove("hidden");
      setTimeout(() => congratsEl.classList.add("hidden"), 2500);
    }
  }, 1000);
};

stopBtn.onclick = () => {
  clearInterval(timerInterval);
  timerInterval = null;

  if (seconds === 0) return;

  const subject = document.getElementById("subject").value || "No Subject";
  const entry = {
    subject,
    time: formatTime(seconds),
    date: new Date().toLocaleString()
  };

  historyData.unshift(entry);
  localStorage.setItem("historyData", JSON.stringify(historyData));

  totalSeconds += seconds;
  localStorage.setItem("totalSeconds", totalSeconds);
  updateTotal();
  renderHistory();

  seconds = 0;
  timerEl.innerText = "00:00:00";
};

resetBtn.onclick = () => {
  seconds = 0;
  timerEl.innerText = "00:00:00";
  clearInterval(timerInterval);
  timerInterval = null;
};

historyBtn.onclick = () => {
  historyPanel.classList.toggle("hidden");
};

clearHistoryBtn.onclick = () => {
  if (!confirm("Are you sure you want to delete all history?")) return;
  historyData = [];
  localStorage.removeItem("historyData");
  renderHistory();
};