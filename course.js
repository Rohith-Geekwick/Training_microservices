const express = require("express");
const app = express();

app.use(express.json());

let courses = [
    { id: 1, name: "JavaScript" },
    { id: 2, name: "NodeJS" },
    { id: 3, name: "Python"}
];

app.get("/course", (req, res) => {
    res.json(courses);
});

app.post("/course", (req, res) => {
    courses.push(req.body);
    res.json({ message: "Course added", data: req.body });
});

app.listen(5002, () => {
    console.log("Course Service running on port 5002");
});
