const API_BASE_URL = window.__API_BASE_URL || "http://localhost:5000/api";

// ---------- Token storage ----------
function getToken() {
  return localStorage.getItem("token");
}
function getUsername() {
  return localStorage.getItem("username");
}
function saveAuth(token, username) {
  localStorage.setItem("token", token);
  localStorage.setItem("username", username);
}
function clearAuth() {
  localStorage.removeItem("token");
  localStorage.removeItem("username");
}
function isLoggedIn() {
  return !!getToken();
}

// ---------- Fetch wrapper that adds the JWT automatically ----------
async function apiFetch(path, options = {}) {
  const headers = options.headers || {};
  if (!headers["Content-Type"] && options.body) {
    headers["Content-Type"] = "application/json";
  }
  if (isLoggedIn()) {
    headers["Authorization"] = "Bearer " + getToken();
  }

  const res = await fetch(`${API_BASE_URL}${path}`, { ...options, headers });
  const contentType = res.headers.get("content-type") || "";
  const data = contentType.includes("application/json") ? await res.json().catch(() => ({})) : await res.text().catch(() => "");

  if (!res.ok) {
    if (typeof data === "string" && data.trim()) {
      throw new Error(data);
    }
    throw new Error(data.error || data.message || `Request failed with status ${res.status}`);
  }
  return data;
}

// ---------- Nav bar (shared across all pages) ----------
function renderNav() {
  const navRight = document.getElementById("nav-right");
  if (!navRight) return;

  if (isLoggedIn()) {
    navRight.innerHTML = `
      <span class="nav-badge">${getUsername()}</span>
      <a href="create-post.html">New Post</a>
      <a href="#" id="logout-link">Logout</a>
    `;
    document.getElementById("logout-link").addEventListener("click", (e) => {
      e.preventDefault();
      clearAuth();
      window.location.href = "index.html";
    });
  } else {
    navRight.innerHTML = `
      <a href="login.html">Login</a>
      <a href="register.html">Register</a>
    `;
  }
}

document.addEventListener("DOMContentLoaded", renderNav);
