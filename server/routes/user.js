const express = require("express");
const bcrypt = require("bcrypt");
const userRoute = express.Router();
const db = require("../dbConnection.js");
const { requireAuth } = require("../auth");
const { withTransaction } = require("../tx");

const saltRounds = 10;
const str = (v) => (typeof v === "string" && v ? v : null);

// Signup: creates USER and USER_LOGIN together in one transaction.
userRoute.post("/", async (req, res) => {
  const body = req.body || {};
  const { username, password } = body;
  if (!str(username) || !str(password)) {
    return res.status(400).json({ status: "error", error: "invalid username or password" });
  }
  try {
    const salt = await bcrypt.genSalt(saltRounds);
    const hash = await bcrypt.hash(password, salt);
    await withTransaction(async (q) => {
      const result = await q(
        "INSERT INTO USER (USERNAME, FIRST, LAST, EMAIL) VALUES ( ?, ?, ?, ? );",
        [username, str(body.first), str(body.last), str(body.email)]
      );
      await q("INSERT INTO USER_LOGIN (USER_ID, PASSWORD, SALT) VALUES ( ?, ?, ? )", [
        result.insertId,
        hash,
        salt,
      ]);
    });
    return res.json({ status: "ok" });
  } catch (err) {
    console.error(err);
    if (err && err.code === "ER_DUP_ENTRY") {
      return res.status(409).json({ status: "error", error: "could not create user" });
    }
    return res.status(500).json({ status: "error", error: "internal error" });
  }
});

userRoute.get("/:username", requireAuth, (req, res) => {
  db.query(
    "SELECT * FROM USER WHERE USERNAME = ? ;",
    [req.params.username],
    (err, results) => {
      if (err) {
        console.error(err);
        return res.status(500).json({ status: "error", error: "internal error" });
      }
      if (results.length === 0 || results[0].ID !== req.userId) {
        return res.status(403).json({ status: "error", error: "forbidden" });
      }
      return res.json({ status: "ok", user: results[0] });
    }
  );
});

module.exports = userRoute;
