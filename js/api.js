//APi
const BASE_URL = "https://jsonplaceholder.typicode.com";

//fetch helper
async function fetchData(endpoint) {
  try {
    const response = await fetch(`${BASE_URL}${endpoint}`);
    if (!response.ok) {
      throw new Error(`HTTP Error: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    console.error("API Request Failed:", error);
    throw error; 
  }
}

//posts
function fetchPosts() {
  return fetchData("/posts");
}
function fetchPostById(postId) {
  return fetchData(`/posts/${postId}`);
}
function fetchUserPosts(userId) {
  return fetchData(`/posts?userId=${userId}`);
}
function fetchPostComments(postId) {
  return fetchData(`/posts/${postId}/comments`);
}

//users
function fetchUsers() {
  return fetchData("/users");
}
function fetchUserById(userId) {
  return fetchData(`/users/${userId}`);
}
//todos
function fetchTodos() {
  return fetchData("/todos");
}

//image helpers
function getPostImageUrl(postId) {
  return `https://picsum.photos/seed/post-${postId}/600/300`;
}
function getAvatarUrl(username) {
  return `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(username)}`;
}