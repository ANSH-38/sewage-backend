const express = require("express");
const app = express();

let latestData = {
    water: 0,
    mq2: 0,
    air: 0
};

app.use(express.json());

app.post("/api/update", (req, res) => {
    latestData = req.body;
    console.log("Updated Data:", latestData);
    res.send({ success: true });
});

app.get("/api/latest", (req, res) => {
    res.send(latestData);
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});
