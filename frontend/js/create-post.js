// If not logged in, don't let them post
if (!isLoggedIn()) {
  alert("Please log in first to write a post.");
  window.location.href = "login.html";
}

const params = new URLSearchParams(window.location.search);
const editId = params.get("id"); // present only when editing an existing post

const form = document.getElementById("post-form");
const status = document.getElementById("status");
const submitBtn = document.getElementById("submit-btn");

function setStatus(message, className = "status") {
  status.textContent = message;
  status.className = className;
}

// If editing, pre-fill the form with the existing post's data
if (editId) {
  document.getElementById("page-title").textContent = "Edit Post - Blog Platform";
  document.getElementById("form-heading").textContent = "Edit Post";
  document.getElementById("submit-btn").textContent = "Save Changes";
  setStatus("Loading post data...");

  apiFetch(`/posts/get/${editId}`)
    .then(post => {
      form.title.value = post.title;
      form.content.value = post.content;
      setStatus("Editing an existing post.");
    })
    .catch(err => { setStatus(err.message, "error"); });
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const formData = new FormData(form);
  const payload = Object.fromEntries(formData.entries());

  try {
    submitBtn.disabled = true;
    submitBtn.textContent = editId ? "Saving..." : "Publishing...";
    if (editId) {
      await apiFetch(`/posts/update/${editId}`, { method: "PUT", body: JSON.stringify(payload) });
      window.location.href = `post.html?id=${editId}`;
    } else {
      const created = await apiFetch("/posts/create", { method: "POST", body: JSON.stringify(payload) });
      window.location.href = `post.html?id=${created.id}`;
    }
  } catch (err) {
    setStatus(err.message, "error");
    submitBtn.disabled = false;
    submitBtn.textContent = editId ? "Save Changes" : "Publish";
  }
});
