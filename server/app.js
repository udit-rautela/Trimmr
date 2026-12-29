const express = require("express");

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Trimmr is running");
});

app.use(express.json());
app.use("/api/linkModifier", require("./linkModifier"));

module.exports = app;