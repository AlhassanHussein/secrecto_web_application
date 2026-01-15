const API_BASE = "http://127.0.0.1:8000";

async function loadFavorites() {
  const token = localStorage.getItem("access_token");
  if (!token) {
    window.location.href = "/login.html";
    return;
  }

  try {
    const res = await fetch(`${API_BASE}/messages/inbox`, {
      headers: { "Authorization": `Bearer ${token}` }
    });

    const favoritesList = document.getElementById("favoritesList");
    favoritesList.innerHTML = "";

    if (res.ok) {
      const { favorites } = await res.json();

      if (favorites.length === 0) {
        favoritesList.innerHTML = `
          <div style="text-align:center; margin-top:100px; opacity:0.4;">
            <div style="font-size:50px;">🤍</div>
            <p>No favorites yet.<br>Heart a message in your inbox!</p>
          </div>`;
        return;
      }

      favorites.forEach(msg => {
        const div = document.createElement("div");
        div.className = "msg-row";
        
        const time = new Date(msg.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

        div.innerHTML = `
          <div class="msg-avatar">❤️</div>
          <div class="msg-content">
            <p class="msg-text">${msg.message}</p>
            <span class="msg-time">${time}</span>
          </div>
        `;
        favoritesList.appendChild(div);
      });
    }
  } catch (err) {
    console.error("Failed to load favorites", err);
  }
}

loadFavorites();
