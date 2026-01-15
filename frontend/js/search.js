const API_BASE = "http://127.0.0.1:8000";

document.getElementById("searchBtn").addEventListener("click", async () => {
  const query = document.getElementById("searchInput").value;
  const token = localStorage.getItem("access_token");

  if (!token) {
    window.location.href = "/login.html";
    return;
  }

  const res = await fetch(`${API_BASE}/users/search?username=${query}`, {
    headers: { "Authorization": `Bearer ${token}` }
  });

  const resultsList = document.getElementById("results");
  resultsList.innerHTML = "";

  if (res.ok) {
    const users = await res.json();
    users.forEach(user => {
      const li = document.createElement("li");
      li.innerHTML = `
        ${user.username} 
        <button onclick="sendAnonymous('${user.username}')">Send Anonymous Message</button>
      `;
      resultsList.appendChild(li);
    });
  } else {
    alert("Error searching users");
  }
});

// Send anonymous message
async function sendAnonymous(username) {
  const message = prompt("Enter your anonymous message:");
  if (!message) return;

  const token = localStorage.getItem("access_token");
  const res = await fetch(`${API_BASE}/messages/send`, {
    method: "POST",
    headers: { 
      "Content-Type": "application/json",
      "Authorization": `Bearer ${token}`
    },
    body: JSON.stringify({ receiver: username, message })
  });

  if (res.ok) alert("Message sent!");
  else alert("Failed to send message");
}
// Require authentication
if (!localStorage.getItem("access_token")) {
  window.location.href = "/login.html";
}
// Get Auth Header
function getAuthHeader() {
  return {
    "Authorization": "Bearer " + localStorage.getItem("access_token")
  };
}
