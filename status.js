const tabs = document.querySelectorAll(".tab");
const content = document.getElementById("tab-content");
const heading = document.querySelector(".status-heading h1");
const headingCopy = document.querySelector(".status-heading p");
const headingIcon = document.querySelector(".status-check");

// If the website and backend use different domains, set this before status.js:
// window.ASTRYX_STATUS_API = "https://your-backend-domain.example/api/status";
const STATUS_API = window.ASTRYX_STATUS_API || "/api/status";

const services = [
  ["Astryx Website", "website"],
  ["Game Services", "game"],
  ["Matchmaking", "matchmaking"]
];
const regions = [
  ["North America", "north-america"],
  ["Europe", "europe"],
  ["Oceania", "oceania"]
];

let currentStatus = {
  status: "yellow",
  label: "Updating",
  updatedAt: null
};
let activeTab = "services";

const statusMeta = {
  green: { label: "Operational", color: "green", heading: "All systems operational", message: "Astryx services are operating normally." },
  yellow: { label: "Updating", color: "yellow", heading: "Astryx is updating", message: "Some services may be temporarily unavailable while updates are in progress." },
  red: { label: "Down", color: "red", heading: "Service disruption", message: "Astryx services are currently unavailable." }
};

function renderStatus() {
  const meta = statusMeta[currentStatus.status] || statusMeta.yellow;
  heading.textContent = meta.heading;
  headingCopy.textContent = currentStatus.updatedAt
    ? `${meta.message} Last updated ${new Date(currentStatus.updatedAt).toLocaleString()}.`
    : meta.message;
  headingIcon.className = `status-check ${meta.color}`;
  headingIcon.textContent = currentStatus.status === "green" ? "✓" :
    currentStatus.status === "yellow" ? "↻" : "!";
  const rows = activeTab === "services" ? services : regions;
  content.innerHTML = rows.map(([name]) =>
    `<div class="status-row"><span><i class="dot ${meta.color}"></i>${name}</span><span class="state ${meta.color}">${meta.label}</span></div>`
  ).join("");
}

async function refreshStatus() {
  try {
    const response = await fetch(STATUS_API, { cache: "no-store" });
    if (!response.ok) throw new Error(`Status API returned ${response.status}`);
    const data = await response.json();
    if (!["green", "yellow", "red"].includes(data.status)) throw new Error("Unknown status");
    currentStatus = data;
    renderStatus();
  } catch (error) {
    currentStatus = {
      status: "yellow",
      label: "Updating",
      updatedAt: null
    };
    heading.textContent = "Status monitoring unavailable";
    headingCopy.textContent = "The status page cannot reach the ASTRYX backend status endpoint.";
    headingIcon.className = "status-check yellow";
    headingIcon.textContent = "!";
    renderRowsWithMessage("Backend connection unavailable");
  }
}

function renderRowsWithMessage(message) {
  const rows = activeTab === "services" ? services : regions;
  content.innerHTML = rows.map(([name]) =>
    `<div class="status-row"><span><i class="dot pending"></i>${name}</span><span class="state">${message}</span></div>`
  ).join("");
}

tabs.forEach(tab => tab.addEventListener("click", () => {
  tabs.forEach(item => {
    const active = item === tab;
    item.classList.toggle("selected", active);
    item.setAttribute("aria-selected", String(active));
  });
  activeTab = tab.dataset.tab;
  renderStatus();
}));

refreshStatus();
setInterval(refreshStatus, 15000);
