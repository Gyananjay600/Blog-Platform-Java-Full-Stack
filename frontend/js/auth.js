// Handles register.html
const registerForm = document.getElementById("register-form");
if (registerForm) {
  registerForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const status = document.getElementById("status");
    status.className = "status";
    status.textContent = "Creating account...";
    const formData = new FormData(registerForm);
    const payload = Object.fromEntries(formData.entries());

    try {
      const data = await apiFetch("/auth/register", {
        method: "POST",
        body: JSON.stringify(payload)
      });
      saveAuth(data.token, data.username);
      window.location.href = "index.html";
    } catch (err) {
      status.textContent = err.message;
      status.className = "error";
    }
  });
}

// Handles login.html
const loginForm = document.getElementById("login-form");
if (loginForm) {
  loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const status = document.getElementById("status");
    status.className = "status";
    status.textContent = "Signing in...";
    const formData = new FormData(loginForm);
    const payload = Object.fromEntries(formData.entries());

    try {
      const data = await apiFetch("/auth/login", {
        method: "POST",
        body: JSON.stringify(payload)
      });
      saveAuth(data.token, data.username);
      window.location.href = "index.html";
    } catch (err) {
      status.textContent = err.message;
      status.className = "error";
    }
  });
}
