const params = new URLSearchParams(window.location.search);
const postId = params.get("id");

function formatDate(value) {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "Unknown date" : date.toLocaleString();
}

function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = str ?? "";
  return div.innerHTML;
}

async function loadPost() {
  const detailEl = document.getElementById("post-detail");
  if (!postId) {
    detailEl.className = "error";
    detailEl.textContent = "Missing post id.";
    return;
  }
  try {
    const post = await apiFetch(`/posts/get/${postId}`);

    const isOwner = isLoggedIn() && getUsername() === post.authorUsername;

    detailEl.className = "detail-card";
    detailEl.innerHTML = `
      <div class="meta-row">
        <span class="pill">Post</span>
        ${isOwner ? `<span class="pill">You own this post</span>` : ""}
      </div>
      <h1>${escapeHtml(post.title)}</h1>
      <div class="meta">by ${escapeHtml(post.authorUsername)} · ${formatDate(post.createdAt)}</div>
      <p style="white-space:pre-wrap; line-height:1.8;">${escapeHtml(post.content)}</p>
      ${isOwner ? `
        <div class="actions">
          <button type="button" onclick="window.location.href='create-post.html?id=${post.id}'">Edit</button>
          <button class="danger" id="delete-post-btn">Delete</button>
        </div>
      ` : ""}
    `;

    if (isOwner) {
      document.getElementById("delete-post-btn").addEventListener("click", async () => {
        if (!confirm("Delete this post permanently?")) return;
        try {
          await apiFetch(`/posts/delete/${postId}`, { method: "DELETE" });
          window.location.href = "index.html";
        } catch (err) {
          alert(err.message);
        }
      });
    }
  } catch (err) {
    detailEl.className = "error";
    detailEl.innerHTML = `Could not load post: ${escapeHtml(err.message)}`;
  }
}

async function loadComments() {
  const listEl = document.getElementById("comments-list");
  if (!postId) {
    listEl.innerHTML = "";
    return;
  }
  try {
    const comments = await apiFetch(`/posts/${postId}/comments`);
    if (comments.length === 0) {
      listEl.innerHTML = "<p class='empty-state'>No comments yet. Be the first to respond.</p>";
      return;
    }
    listEl.innerHTML = comments.map(c => `
      <div class="comment">
        <div class="meta">${escapeHtml(c.authorUsername)} · ${formatDate(c.createdAt)}</div>
        <p>${escapeHtml(c.text)}</p>
        ${isLoggedIn() && getUsername() === c.authorUsername
          ? `<button class="danger" onclick="deleteComment(${c.id})">Delete</button>`
          : ""}
      </div>
    `).join("");
  } catch (err) {
    listEl.innerHTML = `<p class="error">${escapeHtml(err.message)}</p>`;
  }
}

async function deleteComment(commentId) {
  if (!confirm("Delete this comment?")) return;
  try {
    await apiFetch(`/comments/${commentId}`, { method: "DELETE" });
    loadComments();
  } catch (err) {
    alert(err.message);
  }
}

function renderCommentForm() {
  const wrapper = document.getElementById("comment-form-wrapper");
  if (!postId) {
    wrapper.innerHTML = "";
    return;
  }
  if (!isLoggedIn()) {
    wrapper.innerHTML = `<p class="help-text">Please <a class="muted-link" href="login.html">log in</a> to leave a comment.</p>`;
    return;
  }
  wrapper.innerHTML = `
    <form id="comment-form">
      <textarea name="text" rows="3" placeholder="Write a comment..." required></textarea>
      <button type="submit">Add Comment</button>
      <p id="comment-status" class="status" aria-live="polite"></p>
    </form>
  `;
  document.getElementById("comment-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const text = e.target.text.value;
    const commentStatus = document.getElementById("comment-status");
    try {
      await apiFetch(`/posts/${postId}/comments`, { method: "POST", body: JSON.stringify({ text }) });
      e.target.reset();
      commentStatus.textContent = "Comment added.";
      commentStatus.className = "success";
      loadComments();
    } catch (err) {
      commentStatus.textContent = err.message;
      commentStatus.className = "error";
    }
  });
}

loadPost();
loadComments();
renderCommentForm();
