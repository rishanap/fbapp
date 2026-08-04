const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.post("/login", (req, res) => {
    const { username, password } = req.body;

    if (username === "admin" && password === "1234") {
        res.json({ message: "Logged Successfully" });
    } else {
        res.json({ message: "Invalid Username or Password" });
    }
});

app.listen(5000, () => {
    console.log("Server Running on Port 5000");
});