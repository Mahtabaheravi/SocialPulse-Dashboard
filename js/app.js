const loader = document.querySelector("#loader");
const errorBox = document.querySelector("#errorBox");
const sidebar = document.querySelector("#sidebar");
const menuToggle = document.querySelector("#menuToggle");
const sidebarNav = document.querySelector(".sidebar-nav");
const navButtons = document.querySelectorAll(".nav-btn");
const allViews = document.querySelectorAll(".view");
const usersCount = document.querySelector("#usersCount");
const postsStat = document.querySelector("#postsStat");
const usersStat = document.querySelector("#usersStat");
const themeToggle = document.querySelector("#themeToggle");
const themeLabel = document.querySelector("#themeLabel");


const parentTab = {postDetailsView: "postsView", userProfileView: "usersView"};

//shared ui helpers
let activeRequests = 0;
function toggleLoader(isLoading) {
  activeRequests += isLoading ? 1 : -1;
  loader.classList.toggle("hidden", activeRequests <= 0);
}

function renderError(message) {
  errorBox.textContent = message;
  errorBox.classList.remove("hidden");
}
function clearError() {
  errorBox.textContent = "";
  errorBox.classList.add("hidden");
}
function updateSidebarSummary(postsTotal, usersTotal) {
  postsStat.textContent = postsTotal;
  usersStat.textContent = usersTotal;
  usersCount.textContent = `(${usersTotal})`;
}
//view switching
function showView(viewId) {
  allViews.forEach((view) => {
    view.classList.toggle("hidden", view.id !== viewId);
  });

  const activeTab = parentTab[viewId] || viewId;
  navButtons.forEach((button) => {
    button.classList.toggle("active", button.dataset.view === activeTab);
  });
  clearError();
  sidebar.classList.remove("open");
  window.scrollTo(0, 0);
}

//darkor light theme
const THEME_KEY = "socialpulse-theme";
function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  themeLabel.textContent = theme === "dark" ? "Light Mode" : "Dark Mode";
}
function loadSavedTheme() {
  try {
    return localStorage.getItem(THEME_KEY) || "light";
  } catch (error) {
    return "light";
  }
}
function toggleTheme() {
  const nextTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  applyTheme(nextTheme);
  try {
    localStorage.setItem(THEME_KEY, nextTheme);
  } catch (error) {
    console.error("Could not save theme:", error);
  }
}
function initTheme() {
  applyTheme(loadSavedTheme());
  themeToggle.addEventListener("click", toggleTheme);
}
//nav events
function initNavigation() {
  sidebarNav.addEventListener("click", (event) => {
    const button = event.target.closest(".nav-btn");
    if (button) showView(button.dataset.view);
  });
  menuToggle.addEventListener("click", () => {
    sidebar.classList.toggle("open");
  });
}

//app start
function initApp() {
  initTheme();
  initNavigation();
  initPosts();
  initUsers();
  initTodos();
}
document.addEventListener("DOMContentLoaded", initApp);