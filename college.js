const express = require("express");
const app = express();

app.use(express.json());

let colleges = [
    { id: 1, name: "JSSTU" },
    { id: 2, name: "VVCE" },
    { id: 3, name: "PES"}
];

app.get("/colleges", (req, res) => {
    res.json(colleges);
});

app.post("/colleges", (req, res) => {
    colleges.push(req.body);
    res.json({ message: "College added", data: req.body });
});

app.listen(5004, () => {
    console.log("College Service running on port 5004");
});
