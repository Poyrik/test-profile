const root = document.documentElement;
const themeBtn = document.getElementById("theme-toggle");
const savedTheme = localStorage.getItem("theme");

if (savedTheme) {
  root.setAttribute("data-theme", savedTheme);
  themeBtn.textContent = savedTheme === "light" ? "🌙" : "☀️";
}

themeBtn.addEventListener("click", () => {
  const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
  root.setAttribute("data-theme", next);
  localStorage.setItem("theme", next);
  themeBtn.textContent = next === "light" ? "🌙" : "☀️";
});

document.querySelectorAll(".tab").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab, .panel").forEach((el) => el.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById(`tab-${btn.dataset.tab}`).classList.add("active");
  });
});

document.getElementById("copy-btn").addEventListener("click", async () => {
  const toast = document.getElementById("toast");
  try {
    await navigator.clipboard.writeText(window.location.href);
    toast.textContent = "Profile URL copied!";
  } catch {
    toast.textContent = window.location.href;
  }
  setTimeout(() => { toast.textContent = ""; }, 2200);
});
