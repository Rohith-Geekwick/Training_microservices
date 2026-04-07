const express = require("express");
const app = express();

app.use(express.json());

let students = [
    { id: 1, name: "Shreyas" },
    { id: 2, name: "Nikhil BH" },
    { id: 3, name: "Mohith" }
];

app.get("/students", (req, res) => {
    res.json(students);
});

app.post("/students", (req, res) => {
    students.push(req.body);
    res.json({ message: "Student added", data: req.body });
});

app.listen(5001, () => {
    console.log("Student Service running on port 5001");
});

