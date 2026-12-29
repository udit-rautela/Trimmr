require("dotenv").config();
const app = require("./app");
const db = require("./db");

const PORT = process.env.PORT || 5001;

async function start() {
  try {
    await db.query("SELECT 1 FROM links LIMIT 1");
    console.log("Connected to MySQL");
    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("Database error:", error.message);
    process.exit(1);
  }
}

start();