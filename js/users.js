const usersGrid = document.querySelector("#usersGrid");
const userProfile = document.querySelector("#userProfile");
const userPostsList = document.querySelector("#userPostsList");
const backFromProfileBtn = document.querySelector("#backFromProfileBtn");

//avatar
function createAvatar(user, extraClass) {
  const avatar = document.createElement("img");
  avatar.classList.add("avatar", extraClass);
  avatar.src = getAvatarUrl(user.username);
  avatar.alt = `${user.name} avatar`;
  avatar.loading = "lazy";
  //fallback
  avatar.addEventListener("error", () => {
    const initials = document.createElement("div");
    initials.classList.add("avatar", "avatar-fallback", extraClass);
    initials.textContent = user.name .split(" ") .map((part) => part[0]) .slice(0, 2) .join("");
    avatar.replaceWith(initials);
  });
  return avatar;
}
//rendering
function createUserCard(user) {
  const card = document.createElement("article");
  card.classList.add("card", "user-card");
  const avatar = createAvatar(user, "avatar-md");
  const name = document.createElement("h3");
  name.textContent = user.name;
  const username = document.createElement("p");
  username.classList.add("author");
  username.textContent = `@${user.username}`;
  const email = document.createElement("p");
  email.textContent = user.email;
  const profileBtn = document.createElement("button");
  profileBtn.textContent = "View Profile";
  profileBtn.dataset.id = user.id;
  profileBtn.dataset.action = "view-profile";
  card.append(avatar, name, username, email, profileBtn);
  return card;
}

function renderUsers(users) {
  usersGrid.innerHTML = "";
  users.forEach((user) => usersGrid.append(createUserCard(user)));
}
function createInfoLine(label, value) {
  const line = document.createElement("p");
  const strong = document.createElement("strong");
  strong.textContent = `${label}: `;
  line.append(strong, value);
  return line;
}
function renderUserProfile(user) {
  const avatar = createAvatar(user, "avatar-lg");
  const name = document.createElement("h2");
  name.textContent = user.name;
  const username = document.createElement("p");
  username.classList.add("author");
  username.textContent = `@${user.username}`;
  userProfile.innerHTML = "";
  userProfile.append(avatar, name, username,
    createInfoLine("Email", user.email),
    createInfoLine("Phone", user.phone),
    createInfoLine("Website", user.website),
    createInfoLine("City", user.address.city),
    createInfoLine("Company", user.company.name)
  );
}
function renderUserPosts(posts, authorName) {
  userPostsList.innerHTML = "";
  posts.forEach((post) => {
    userPostsList.append(createPostCard(post, authorName));
  });
}

//loading data
async function loadUsers() {
  clearError();
  toggleLoader(true);
  try {
    if (allUsers.length === 0) {
      allUsers = await fetchUsers();
    }
    renderUsers(allUsers);
  } catch (error) {
    renderError("Could not load users. Please try again");
  } finally {
    toggleLoader(false);
  }
}
async function showUserProfile(userId) {
  clearError();
  toggleLoader(true);
  try {
    const [user, posts] = await Promise.all([fetchUserById(userId), fetchUserPosts(userId),]);
    renderUserProfile(user);
    renderUserPosts(posts, user.name);
    showView("userProfileView");
  } catch (error) {
    console.error("Profile error:", error);
    renderError("Could not load this profile. Please try again");
  } finally {
    toggleLoader(false);
  }
}

//events
function initUsers() {
  usersGrid.addEventListener("click", (event) => {
    const button = event.target.closest("[data-action='view-profile']");
    if (button) showUserProfile(button.dataset.id);
  });
  userPostsList.addEventListener("click", handlePostCardClick);
  backFromProfileBtn.addEventListener("click", () => showView("usersView"));
  loadUsers();
}