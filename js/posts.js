let allPosts = [];
let allUsers = [];
const postsGrid = document.querySelector("#postsGrid");
const noResults = document.querySelector("#noResults");
const searchInput = document.querySelector("#searchInput");
const authorSelect = document.querySelector("#authorSelect");
const resetBtn = document.querySelector("#resetBtn");
const filterForm = document.querySelector("#filterForm");
const postDetails = document.querySelector("#postDetails");
const commentsCount = document.querySelector("#commentsCount");
const commentsList = document.querySelector("#commentsList");
const backFromPostBtn = document.querySelector("#backFromPostBtn");
const favoritesBtn = document.querySelector("#favoritesBtn");

//favorites
const FAVORITES_KEY = "socialpulse-favorites";
let showFavoritesOnly = false;
function loadFavorites() {
  try {
    return JSON.parse(localStorage.getItem(FAVORITES_KEY)) || [];
  } catch (error) {
    return [];
  }
}
let favoriteIds = loadFavorites();
function saveFavorites() {
  localStorage.setItem(FAVORITES_KEY, JSON.stringify(favoriteIds));
}
function isFavorite(postId) {
  return favoriteIds.includes(postId);
}
function toggleFavorite(postId) {
  if (isFavorite(postId)) {
    favoriteIds = favoriteIds.filter((id) => id !== postId);
  } else {
    favoriteIds.push(postId);
  }
  saveFavorites();
}
function updateFavoriteButton(button) {
  const saved = isFavorite(Number(button.dataset.id));
  const icon = document.createElement("i");
  icon.className = saved ? "fa-solid fa-heart" : "fa-regular fa-heart";
  icon.setAttribute("aria-hidden", "true");
  const label = document.createElement("span");
  label.textContent = saved ? "Saved" : "Save";
  button.replaceChildren(icon, label);
  button.classList.toggle("active", saved);
  button.setAttribute("aria-pressed", saved);
}
//helper
function getAuthorName(userId) {
  const author = allUsers.find((user) => user.id === userId);
  return author ? author.name : "Unknown author";
}
//rendering
function createPostCard(post, authorName) {
  const card = document.createElement("article");
  card.classList.add("card");
  const cover = document.createElement("img");
  cover.classList.add("card-cover");
  cover.src = getPostImageUrl(post.id);
  cover.alt = "";
  cover.loading = "lazy";
  card.classList.add("has-cover");
  //if the image fails
  cover.addEventListener("error", () => {
    cover.remove();
    card.classList.remove("has-cover");
  });
  const title = document.createElement("h3");
  title.textContent = post.title;
  const author = document.createElement("p");
  author.classList.add("author");
  author.textContent = `By ${authorName}`;
  const body = document.createElement("p");
  body.textContent = post.body;
  const detailsBtn = document.createElement("button");
  detailsBtn.textContent = "View Details";
  detailsBtn.dataset.id = post.id;
  detailsBtn.dataset.action = "view-post";
  const favoriteBtn = document.createElement("button");
  favoriteBtn.classList.add("fav-btn");
  favoriteBtn.dataset.id = post.id;
  favoriteBtn.dataset.action = "toggle-favorite";
  updateFavoriteButton(favoriteBtn);
  const actions = document.createElement("div");
  actions.classList.add("card-actions");
  actions.append(favoriteBtn, detailsBtn);
  card.append(cover, title, author, body, actions);
  return card;
}
function renderPosts(posts) {
  postsGrid.innerHTML = "";
  noResults.classList.toggle("hidden", posts.length > 0);
  posts.forEach((post) => {
    const card = createPostCard(post, getAuthorName(post.userId));
    postsGrid.append(card);
  });
}
function populateAuthorSelect() {
  const options = allUsers.map((user) => {
    const option = document.createElement("option");
    option.value = user.id;
    option.textContent = user.name;
    return option;
  });
  authorSelect.append(...options);
}

//search and filter 
function applyFilters() {
  const searchTerm = searchInput.value.trim().toLowerCase();
  const selectedAuthor = authorSelect.value;
  const filteredPosts = allPosts.filter((post) => {
    const matchesTitle = post.title.toLowerCase().includes(searchTerm);
    const matchesAuthor = selectedAuthor === "all" || post.userId === Number(selectedAuthor);
    const matchesFavorite = !showFavoritesOnly || isFavorite(post.id);
    return matchesTitle && matchesAuthor && matchesFavorite;
  });
  renderPosts(filteredPosts);
}
function resetFilters() {
  searchInput.value = "";
  authorSelect.value = "all";
  showFavoritesOnly = false;
  favoritesBtn.classList.remove("active");
  renderPosts(allPosts);
}
//loading posts 
async function loadPosts() {
  clearError();
  toggleLoader(true);
  try {
    [allPosts, allUsers] = await Promise.all([fetchPosts(), fetchUsers()]);
    populateAuthorSelect();
    renderPosts(allPosts);
    updateSidebarSummary(allPosts.length, allUsers.length);
  } catch (error) {
    renderError("Could not load posts. Please check your connection and try again");
  } finally {
    toggleLoader(false);
  }
}

//post details and comments
function createCommentItem(comment) {
  const item = document.createElement("article");
  item.classList.add("comment");
  const avatar = document.createElement("div");
  avatar.classList.add("comment-avatar");
  avatar.textContent = comment.email.charAt(0).toUpperCase();
  const content = document.createElement("div");
  content.classList.add("comment-content");
  const header = document.createElement("div");
  header.classList.add("comment-header");
  const name = document.createElement("h4");
  name.classList.add("comment-name");
  name.textContent = comment.name;
  const email = document.createElement("span");
  email.classList.add("comment-email");
  email.textContent = comment.email;
  header.append(name, email);
  const body = document.createElement("p");
  body.classList.add("comment-body");
  body.textContent = comment.body;
  content.append(header, body);
  item.append(avatar, content);
  return item;
}
async function showPostDetails(postId) {
  clearError();
  toggleLoader(true);
  try {
    const [post, comments] = await Promise.all([
      fetchPostById(postId),
      fetchPostComments(postId),
    ]);
    const title = document.createElement("h2");
    title.textContent = post.title;
    const author = document.createElement("p");
    author.classList.add("author");
    author.textContent = `By ${getAuthorName(post.userId)}`;
    const body = document.createElement("p");
    body.textContent = post.body;
    postDetails.innerHTML = "";
    postDetails.append(title, author, body);
    commentsList.innerHTML = "";
    comments.forEach((comment) => commentsList.append(createCommentItem(comment)));
    commentsCount.textContent = comments.length;
    showView("postDetailsView");
  } catch (error) {
    renderError("Could not load this post. Please try again");
  } finally {
    toggleLoader(false);
  }
}

//events
function handlePostCardClick(event) {
  const button = event.target.closest("button[data-action]");
  if (!button) return;
  const postId = Number(button.dataset.id);
  if (button.dataset.action === "view-post") {
    showPostDetails(postId);
  }
  if (button.dataset.action === "toggle-favorite") {
    toggleFavorite(postId);
    updateFavoriteButton(button);
    if (showFavoritesOnly) applyFilters();
  }
}
function initPosts() {
  //live search
  searchInput.addEventListener("input", applyFilters);
  authorSelect.addEventListener("change", applyFilters);
  resetBtn.addEventListener("click", resetFilters);
  filterForm.addEventListener("submit", (event) => event.preventDefault());
  postsGrid.addEventListener("click", handlePostCardClick);
  favoritesBtn.addEventListener("click", () => {
    showFavoritesOnly = !showFavoritesOnly;
    favoritesBtn.classList.toggle("active", showFavoritesOnly);
    applyFilters();
  });
  backFromPostBtn.addEventListener("click", () => showView("postsView"));
  loadPosts();
}