const express = require("express");
const db = require("./db");
const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Trimmr is running");
});

app.use(express.json());
app.use("/api/linkModifier", require("./linkModifier"));

app.get("/:code", async (req, res) => {
  const [rows] = await db.query(
    "SELECT original_url FROM links WHERE code = ?",
    [req.params.code]
  );

  if (rows.length === 0) {
    return res.status(404).send("Link not found");
  }

  await db.query("UPDATE links SET clicks = clicks + 1 WHERE code = ?", [req.params.code]);
  res.redirect(rows[0].original_url);
});

module.exports = app;