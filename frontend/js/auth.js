const API_BASE = "http://127.0.0.1:8000";

document.addEventListener("DOMContentLoaded", function() {
  console.log("Auth.js loaded, DOM ready");
  
  // Signup
  const signupForm = document.getElementById("signupForm");
  console.log("Signup form found:", signupForm ? "yes" : "no");
  
  if (signupForm) {
    signupForm.addEventListener("submit", async e => {
      console.log("Signup form submitted");
      e.preventDefault();

      const username = document.getElementById("username").value;
      const password = document.getElementById("password").value;
      const confirmPassword = document.getElementById("confirmPassword").value;
      const email = document.getElementById("email")?.value || null;
      const phone = document.getElementById("phone")?.value || null;
      
      // Check if passwords match
      if (password !== confirmPassword) {
        alert("Passwords do not match!");
        console.error("Passwords do not match");
        return;
      }
      
      console.log("Signup data:", {username, password, email, phone});

      try {
        const res = await fetch(`${API_BASE}/auth/signup`, {
          method: "POST",
          headers: {"Content-Type": "application/json"},
          body: JSON.stringify({ username, password, email, phone })
        });

        console.log("Signup response status:", res.status);

        if (res.ok) {
          const data = await res.json();
          console.log("Signup success, data:", data);
          localStorage.setItem("access_token", data.access_token);
          alert("Account created!");
          window.location.href = "profile.html";
        } else {
          const errText = await res.text();
          console.error("Signup error:", errText);
          alert("Error creating account: " + (errText || res.statusText));
        }
      } catch (err) {
        console.error("Signup fetch error:", err);
        alert("Signup error: " + err.message);
      }
    });
  }

  // Login
  const loginForm = document.getElementById("loginForm");
  console.log("Login form found:", loginForm ? "yes" : "no");
  
  if (loginForm) {
    loginForm.addEventListener("submit", async e => {
      console.log("Login form submitted");
      e.preventDefault();

      const username = document.getElementById("username").value;
      const password = document.getElementById("password").value;

      try {
        const res = await fetch(`${API_BASE}/auth/login`, {
          method: "POST",
          headers: {"Content-Type": "application/json"},
          body: JSON.stringify({ username, password })
        });

        console.log("Login response status:", res.status);

        if (res.ok) {
          const data = await res.json();
          localStorage.setItem("access_token", data.access_token);
          console.log("Login successful, token stored, redirecting...");
          window.location.href = "/profile.html";
        } else {
          const errText = await res.text();
          console.error("Login error:", errText);
          alert("Login failed: " + (errText || res.statusText));
        }
      } catch (err) {
        alert("Login error: " + err.message);
        console.error("Login error:", err);
      }
    });
  }

  // Logout
  const logoutBtn = document.getElementById("logoutBtn");
  if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
      localStorage.removeItem("access_token");
      window.location.href = "/login.html";
    });
  }
});

// Check Auth Status
function isAuthenticated() {
  return !!localStorage.getItem("access_token");
}
// Redirect if not authenticated
function requireAuth() {
  if (!isAuthenticated()) {
    window.location.href = "/login.html";
  }
}
// Get Auth Header
function getAuthHeader() {
  return {
    "Authorization": "Bearer " + localStorage.getItem("access_token")
  };
}

// expose helpers globally for non-module scripts
window.isAuthenticated = isAuthenticated;
window.requireAuth = requireAuth;
window.getAuthHeader = getAuthHeader;
