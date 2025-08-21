# 🛠️ Smart Helpdesk

A simple helpdesk ticketing system where users can create support tickets, the system auto-classifies them, suggests draft replies, and logs every action for full transparency.  
Built with **MERN Stack** (MongoDB, Express, React, Node.js).

---

## 🚀 Features
- ✍️ **Create Tickets** – Users can submit tickets with a title & description.
- 🤖 **Auto Classification** – System classifies tickets into categories (`billing`, `tech`, `shipping`, `other`).
- 📨 **Draft Reply Suggestion** – AI-like draft reply generated for agent reference.
- 📜 **Audit Logs** – Every action (ticket_created, classified, draft_generated, status_updated) is stored in MongoDB and viewable via frontend.
- 🔄 **Update Ticket Status** – Tickets can move through lifecycle:
  - `open`
  - `triaged`
  - `waiting_human`
  - `resolved`
  - `closed`
- 👀 **View Logs in UI** – Logs are displayed in real-time inside the frontend.

---

## 🛠️ Tech Stack
- **Frontend:** React (Vite), React Router
- **Backend:** Node.js, Express.js
- **Database:** MongoDB (Mongoose ODM)
- **Other:** Nodemon, Crypto, Dotenv

## 📂 Project Structure
smart-helpdesk/
├── server/ # Backend
│ ├── models/ # Mongoose schemas
│ │ ├── Ticket.js
│ │ ├── AuditLog.js
│ │ └── User.js (optional)
│ ├── routes/
│ │ └── tickets.js
│ ├── services/
│ │ └── agent.js
│ ├── index.js # Entry point
│ └── .env # Environment variables
├── client/ # Frontend
│ ├── src/
│ │ ├── App.jsx
│ │ ├── components/
│ │ │ ├── TicketForm.jsx
│ │ │ ├── TicketList.jsx
│ │ │ └── Logs.jsx
│ ├── package.json
│ └── README.md
└── screenshots

## ⚙️ Setup Instructions

### 1️⃣ Clone Repo
```bash
git clone <repo-url>
cd smart-helpdesk
2️⃣ Setup Backend
bash
Copy
Edit
cd server
npm install
Create .env file inside server/:

env
Copy
Edit
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/helpdesk
Start backend:

bash
Copy
Edit
npm run dev
✅ Backend runs at: http://localhost:5000

3️⃣ Setup Frontend
bash
Copy
Edit
cd ../client
npm install
npm run dev
✅ Frontend runs at: http://localhost:5173

🌐 API Endpoints
Method	Endpoint	            Description
GET  	/api/tickets	        Fetch all tickets
POST	/api/tickets	        Create new ticket
PATCH	/api/tickets/:id/status	Update ticket status
GET	    /api/tickets/:id/logs	Fetch audit logs for ticket

🖼️ Screenshots

Tickets Page – List tickets, update statuses

New Ticket Form – Create new ticket

Logs Page – View detailed logs of actions

MongoDB CLI – Data stored in tickets and auditlogs

✅ Testing Checklist

 Start MongoDB locally (mongod running)

 Run backend (npm run dev in /server)

 Run frontend (npm run dev in /client)

 Create a few tickets

 Change status (open → resolved → closed)

 View logs update in real-time

 Verify data in MongoDB (mongosh)