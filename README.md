# 🚀 User API

A simple REST API built using Node.js and Express to manage user data efficiently.

---

## 📌 Features

- 📥 Get all users
- 🔍 Get user by ID
- ➕ Create new user
- ✏️ Update user details
- ❌ Delete user
- 📂 JSON-based data storage

---

## 🛠️ Tech Stack

- Node.js
- Express.js
- JSON (Mock Data)
- REST API

---

## 📁 Project Structure


project01/
│── MOCK_DATA.json
│── index.js
│── package.json


---

## ⚙️ Installation & Setup

### 1️⃣ Clone the repository
```bash
git clone https://github.com/Kishan-techno/user_api.git
cd user_api
2️⃣ Install dependencies
npm install
3️⃣ Run the server
node index.js

Server will start at:

http://localhost:8000
📡 API Endpoints
Get all users
GET /api/users
Get user by ID
GET /api/users/:id
Create user
POST /api/users
Update user
PATCH /api/users/:id
Delete user
DELETE /api/users/:id
📌 Example Response
{
  "id": 1,
  "first_name": "Kishan",
  "last_name": "Kumar"
}
🎯 Future Improvements
Connect with MongoDB
Add authentication (JWT)
Add validation (Joi/Zod)
Deploy on cloud
👨‍💻 Author

Kishan Kumar

GitHub: https://github.com/Kishan-techno
