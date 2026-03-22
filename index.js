const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 8000;

// File path (auto-detect correct location)
const filePath = path.join(__dirname, "MOCK_DATA.json");

// Middleware (only body parser, no custom middleware)
app.use(express.urlencoded({ extended: false }));
app.use(express.json());

// Helper function to read users
const getUsers = () => {
    return JSON.parse(fs.readFileSync(filePath, "utf-8"));
};

// Helper function to save users
const saveUsers = (data, res, successResponse) => {
    fs.writeFile(filePath, JSON.stringify(data, null, 2), (err) => {
        if (err) {
            return res.status(500).json({ message: "Error saving data" });
        }
        return res.json(successResponse);
    });
};

// ---------------- ROUTES ---------------- //

// HTML Route
app.get("/users", (req, res) => {
    const users = getUsers();

    const html = `
    <ul>
    ${users.map((user) => `<li>${user.first_name}</li>`).join("")}
    </ul>
    `;
    res.send(html);
});

// GET all users
app.get("/api/users", (req, res) => {
    const users = getUsers();
    return res.json(users);
});

// GET user by ID
app.get("/api/users/:id", (req, res) => {
    const users = getUsers();
    const id = Number(req.params.id);

    const user = users.find((u) => u.id === id);

    if (!user) {
        return res.status(404).json({ message: "User not found" });
    }

    return res.json(user);
});

// CREATE user
app.post("/api/users", (req, res) => {
    const users = getUsers();
    const body = req.body;

    const newUser = {
        id: users.length ? users[users.length - 1].id + 1 : 1,
        ...body
    };

    users.push(newUser);

    saveUsers(users, res, { message: "User created", user: newUser });
});

// UPDATE user
app.patch("/api/users/:id", (req, res) => {
    const users = getUsers();
    const id = Number(req.params.id);
    const body = req.body;

    const index = users.findIndex((u) => u.id === id);

    if (index === -1) {
        return res.status(404).json({ message: "User not found" });
    }

    users[index] = { ...users[index], ...body };

    saveUsers(users, res, { message: "User updated", user: users[index] });
});

// DELETE user
app.delete("/api/users/:id", (req, res) => {
    let users = getUsers();
    const id = Number(req.params.id);

    const newUsers = users.filter((u) => u.id !== id);

    if (newUsers.length === users.length) {
        return res.status(404).json({ message: "User not found" });
    }

    saveUsers(newUsers, res, { message: "User deleted successfully" });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server Started at PORT: ${PORT}`);
});