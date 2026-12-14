const tabs = document.querySelectorAll(".tab");
const content = document.getElementById("tab-content");
const views = {
  services: [
    ["Astryx Website", "Monitoring not connected"],
    ["Game Services", "Monitoring not connected"],
    ["Matchmaking", "Monitoring not connected"]
  ],
  regions: [
    ["North America", "Monitoring not connected"],
    ["Europe", "Monitoring not connected"],
    ["Oceania", "Monitoring not connected"]
  ]
};
tabs.forEach(tab => tab.addEventListener("click", () => {
  tabs.forEach(item => {
    const active = item === tab;
    item.classList.toggle("selected", active);
    item.setAttribute("aria-selected", String(active));
  });
  content.innerHTML = views[tab.dataset.tab].map(([name, state]) =>
    `<div class="status-row"><span><i class="dot pending"></i>${name}</span><span class="state">${state}</span></div>`
  ).join("");
}));
