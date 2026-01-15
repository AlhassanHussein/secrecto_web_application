const API_BASE = "http://127.0.0.1:8000";

async function loadInbox() {
  const token = localStorage.getItem("access_token");
  if (!token) {
    window.location.href = "/login.html";
    return;
  }

  try {
    const res = await fetch(`${API_BASE}/messages/inbox`, {
      headers: { "Authorization": `Bearer ${token}` }
    });

    const messagesList = document.getElementById("messagesList");
    messagesList.innerHTML = "";

    if (res.ok) {
      const { messages } = await res.json();

      if (messages.length === 0) {
          messagesList.innerHTML = `<p style="text-align:center; color:gray; margin-top:50px;">No secrets yet...</p>`;
          return;
      }

      messages.forEach(msg => {
        const div = document.createElement("div");
        div.className = "msg-row";
        
        // Formating date
        const time = new Date(msg.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

        div.innerHTML = `
          <div class="msg-avatar">🤫</div>
          <div class="msg-content">
            <p class="msg-text">${msg.message}</p>
            <span class="msg-time">${time}</span>
          </div>
          <button class="heart-btn" onclick="addFavorite(${msg.id})">🤍</button>
        `;
        messagesList.appendChild(div);
      });
    }
  } catch (err) {
    console.error("Inbox load failed", err);
  }
}

async function addFavorite(msgId) {
  const token = localStorage.getItem("access_token");
  const res = await fetch(`${API_BASE}/messages/${msgId}/favorite`, {
    method: "POST",
    headers: { "Authorization": `Bearer ${token}` }
  });

  if (res.ok) {
    // Visual feedback: briefly show a red heart before reloading
    event.target.innerText = "❤️";
    setTimeout(loadInbox, 400);
  }
}

loadInbox();
