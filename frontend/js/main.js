let allPosts = [];

async function loadPosts() {
  const listEl = document.getElementById("posts-list");
  try {
    const posts = await apiFetch("/posts/get");
    allPosts = Array.isArray(posts) ? posts : [];
    renderPosts(allPosts);
  } catch (err) {
    listEl.className = "error";
    listEl.innerHTML = `Could not load posts: ${escapeHtml(err.message)}`;
  }
}

function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = str ?? "";
  return div.innerHTML;
}

function formatDate(value) {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "Unknown date" : date.toLocaleString();
}

function summarizeText(text, maxLength = 160) {
  const content = String(text || "").trim();
  if (content.length <= maxLength) {
    return content;
  }
  return `${content.slice(0, maxLength).trimEnd()}...`;
}

function renderPosts(posts) {
  const listEl = document.getElementById("posts-list");
  const countEl = document.getElementById("post-count");

  if (countEl) {
    countEl.textContent = String(posts.length);
  }

  if (posts.length === 0) {
    listEl.className = "empty-state";
    listEl.textContent = "No posts match your search yet.";
    return;
  }

  listEl.className = "card-grid";
  listEl.innerHTML = posts.map((post) => `
    <article class="post-card">
      <div class="meta-row">
        <span class="pill">Post</span>
        <span class="meta">${escapeHtml(post.authorUsername || "Unknown author")}</span>
      </div>
      <h3><a href="post.html?id=${post.id}">${escapeHtml(post.title || "Untitled post")}</a></h3>
      <div class="meta">${formatDate(post.createdAt)}</div>
      <p>${escapeHtml(summarizeText(post.content, 180))}</p>
      <a class="muted-link" href="post.html?id=${post.id}">Read more</a>
    </article>
  `).join("");
}

function filterPosts(query) {
  const normalized = query.trim().toLowerCase();
  if (!normalized) {
    renderPosts(allPosts);
    return;
  }

  renderPosts(allPosts.filter((post) => {
    const title = String(post.title || "").toLowerCase();
    const author = String(post.authorUsername || "").toLowerCase();
    const content = String(post.content || "").toLowerCase();
    return title.includes(normalized) || author.includes(normalized) || content.includes(normalized);
  }));
}

document.addEventListener("DOMContentLoaded", () => {
  const searchInput = document.getElementById("post-search");
  if (searchInput) {
    searchInput.addEventListener("input", (event) => filterPosts(event.target.value));
  }

  loadPosts();
});
