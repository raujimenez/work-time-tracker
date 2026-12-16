const express = require("express");
const userRoute = express.Router();
const db = require("../dbConnection.js");
const { requireAuth } = require("../auth");

userRoute.post("/", (req, res) => {
  if (!req.body.username) {
    return res.json({
      status: "error",
      error: "invalid username",
    });
  }
  db.query(
    " INSERT INTO USER (USERNAME, FIRST, LAST, EMAIL) VALUES ( ?, ?, ?, ? );",
    [
      req.body.username,
      req.body.first ? req.body.first : null,
      req.body.last ? req.body.last : null,
      req.body.email ? req.body.email : null,
    ],
    (err) => {
      if (err) {
        console.error(err);
        return res.status(400).json({
          status: "error",
          error: "could not create user",
        });
      }
      return res.json({ status: "ok" });
    }
  );
});

userRoute.get("/:username", requireAuth, (req, res) => {
  if (!req.params.username) {
    return res.json({ status: "error", error: "missing username" });
  }

  db.query(
    "SELECT * FROM USER WHERE USERNAME = ? ;",
    [req.params.username],
    (err, results, fields) => {
      if (err) {
        console.error(err);
        return res.status(500).json({ status: "error", error: "internal error" });
      }
      if (results.length === 0 || results[0].ID !== req.userId) {
        return res.status(403).json({ status: "error", error: "forbidden" });
      }
      return res.json({
        status: "ok",
        user: results[0],
      });
    }
  );
});

module.exports = userRoute;
