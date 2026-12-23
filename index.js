const express = require("express");
const users = require("./MOCK_DATA.json");
const fs = require("fs");
const app = express();
const port = 3000;

app.get("/api/getAllUsers", (req, res) => {
    res.json(users);
});

app.use(express.urlencoded({ extended: true }));
app.use((req, res, next) => {
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Access-Control-Allow-Methods", "GET, POST, PATCH, DELETE");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type");
    next();
}); 
app.route("/api/getUser/:id")
                            .get((req, res) => {
                                const userId = parseInt(req.params.id);
                                const user = users.find((user) => user.id === userId);
                                if (!user) {
                                    return res.status(404).json({ error: "User not found" });
                                }
                                res.status(200).json(user);
                            })
                            .patch((req, res) => {
                                const userId = parseInt(req.params.id);
                                const userIndex = users.findIndex((user) => user.id === userId);
                                if (userIndex === -1) {
                                    return res.status(404).json({ error: "User not found" });
                                }
                                Object.assign(users[userIndex], req.body);
                                res.status(200).json(users[userIndex]);
                            })
                            .delete((req, res) => {
                                const userId = parseInt(req.params.id);
                                const userIndex = users.findIndex((user) => user.id === userId);
                                if (userIndex === -1) {
                                    return res.status(404).json({ error: "User not found" });
                                }
                                users.splice(userIndex, 1);
                                res.status(200).json({ message: "User deleted successfully" });
                            });
app.post("/api/addUser", (req, res) => {
    const newUser = req.body;
    users.push(newUser);
    fs.writeFileSync("MOCK_DATA.json", JSON.stringify(users), (err,data) => {
        if (err) {
            console.error("Error writing to file:", err);
            return res.status(500).json({ error: "Failed to add user" });
        }
});
    res.status(201).json({ message: "User added successfully", user: newUser });
});

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});