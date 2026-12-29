const express = require("express");
const crypto = require("crypto");
const db = require("./db");

const router = express.Router();

router.post("/", async (req, res) => {
  const url = req.body?.url;

  if (!URL.canParse(url) || !/^https?:\/\//i.test(url)) {
    return res.status(400).json({ error: "Enter a valid http or https URL" });
  }

  const code = crypto.randomBytes(4).toString("base64url");
  await db.query("INSERT INTO links (code, original_url) VALUES (?, ?)", [code, url]);

  res.status(201).json({ code, shortUrl: `http://localhost:5001/${code}` });
});

module.exports = router;