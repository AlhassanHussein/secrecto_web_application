
## WHAT IS SECRETO "Monolithic Application"

Secreto is a privacy-first web application designed for honest, unfiltered, and anonymous communication. In a world where people often hold back their thoughts, this platform provides a safe space for anyone to share truths, secrets, or constructive feedback without revealing their identity.
🚀 Key Features


Anonymous Messaging: Users can send messages to anyone via a unique link without needing to create an account or reveal their name.
Shareable Profiles: Every user gets a personalized dashboard and a unique shareable link for their social media bios.
Privacy-First Design: We prioritize user data protection. Messages are intended to be ephemeral or easily managed by the receiver.
Real-time Notifications: Receive instant updates when someone leaves a new "truth" or "secret" on your profile.
Response Management: The recipient has full control over their dashboard to view or delete messages.

```
.
├── backend/
│   ├── app/
│   │   ├── api/
│   │   │   ├── routes/
│   │   │   │   ├── auth.py
│   │   │   │   ├── messages.py
│   │   │   │   └── user.py
│   │   │   └── deps.py
│   │   ├── core/
│   │   │   ├── config.py
│   │   │   ├── dependencies.py
│   │   │   ├── jwt.py
│   │   │   └── security.py
│   │   ├── db/
│   │   │   ├── base.py
│   │   │   ├── database.py
│   │   │   ├── init_db.py
│   │   │   └── models.py
│   │   ├── models/
│   │   │   ├── message.py
│   │   │   ├── refresh_token.py
│   │   │   └── user.py
│   │   ├── routers/
│   │   │   ├── auth.py
│   │   │   ├── messages.py
│   │   │   └── users.py
│   │   ├── schemas/
│   │   │   ├── auth.py
│   │   │   ├── message.py
│   │   │   └── user.py
│   │   └── main.py
│   ├── Dockerfile
│   ├── requirements.txt
│   └── uvicorn.log
├── frontend/
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   ├── api.js
│   │   ├── auth.js
│   │   ├── favorites.js
│   │   ├── inbox.js
│   │   ├── profile.js
│   │   └── search.js
│   ├── favorites.html
│   ├── inbox.html
│   ├── index.html
│   ├── login.html
│   ├── profile.html
│   ├── search.html
│   └── signup.html
├── nginx/
│   └── secreto_code.conf
├── docker-compose.yml
├── README.md
└── paths.txt
```

## Prerequisites

Make sure you have the following installed on your system:

* **Python** 3.8 or higher
* **pip** (Python package manager)

Install the required dependencies:

```bash
pip install -r requirements.txt
```

## Run the Application

make sure you are inside backend/
Start the development server using Uvicorn:

```bash
python -m uvicorn app.main:app --host 127.0.0.1 --port 8000
```






