const API_BASE = "http://127.0.0.1:8000";

document.addEventListener("DOMContentLoaded", function() {
  console.log("DOM loaded, initializing profile...");

  // Load user profile
  async function loadProfile() {
    const token = localStorage.getItem("access_token");
    console.log("Token:", token ? "exists" : "not found");
    
    if (!token) {
      window.location.href = "/login.html";
      return;
    }

    try {
      console.log("Fetching " + API_BASE + "/users/me...");
      const res = await fetch(`${API_BASE}/users/me`, {
        headers: { "Authorization": `Bearer ${token}` }
      });

      console.log("Response status:", res.status);

      if (res.ok) {
        const data = await res.json();
        console.log("Profile data:", data);
        document.getElementById("profileUsername").innerText = data.username;
        document.getElementById("profileContact").innerText = data.contact || "Not provided";
      } else {
        const errText = await res.text();
        console.error("Failed to load profile:", res.status, errText);
        alert("Failed to load profile: " + (errText || res.statusText));
      }
    } catch (err) {
      console.error("Profile load error:", err);
      alert("Error loading profile: " + err.message);
    }
  }

  loadProfile();

  // Send anonymous message
  const messageForm = document.getElementById("messageForm");
  if (messageForm) {
    messageForm.addEventListener("submit", async e => {
      e.preventDefault();
      const token = localStorage.getItem("access_token");

      const receiver = document.getElementById("receiver").value;
      const message = document.getElementById("message").value;

      const res = await fetch(`${API_BASE}/messages/send`, {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({ receiver, message })
      });

      if (res.ok) {
        alert("Message sent successfully!");
        document.getElementById("messageForm").reset();
      } else {
        const text = await res.text();
        alert("Failed to send message: " + (text || res.statusText));
      }
    });
  }

  // Logout - NOW the button definitely exists
  const logoutBtn = document.getElementById("logoutBtn");
  console.log("Logout button found:", logoutBtn ? "yes" : "no");

  if (logoutBtn) {
    logoutBtn.addEventListener("click", function(e) {
      console.log("Logout button clicked!");
      e.preventDefault();
      e.stopPropagation();
      localStorage.clear();
      console.log("Storage cleared, redirecting to /index.html");
      window.location.href = "/index.html";
    });
    console.log("Logout event listener attached successfully");
  } else {
    console.error("ERROR: Logout button not found in DOM!");
  }

  // Require authentication
  if (!localStorage.getItem("access_token")) {
    window.location.href = "/login.html";
  }
});

// Get Auth Header
function getAuthHeader() {
  return {
    "Authorization": "Bearer " + localStorage.getItem("access_token")
  };
}

window.getAuthHeader = getAuthHeader;