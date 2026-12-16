const db = require("../dbConnection");
const express = require("express");
const { withTransaction } = require("../tx");

const ManyTasksRoute = require("./ManyTasks");

const tasksRoute = express.Router();

tasksRoute.use("/users", ManyTasksRoute);

const bit = (v) => (typeof v === "boolean" ? (v ? 1 : 0) : null);
const str = (v) => (typeof v === "string" && v ? v : null);

// Creates the task and links it to the caller in one transaction.
tasksRoute.post("/", async (req, res) => {
  const body = req.body || {};
  try {
    const taskId = await withTransaction(async (q) => {
      const result = await q(
        "INSERT INTO TASKS (TITLE, DESCRIPTION, PR_SUBMITTED, PR_REVIEWED) VALUES (?, ?, ?, ?)",
        [
          str(body.title),
          str(body.description),
          bit(body.prsubmitted),
          bit(body.prreviewed),
        ]
      );
      await q(
        "INSERT INTO EVENTS (USER_ID, TASK_ID, CREATED_ON, LAST_MODIFIED) VALUES ( ?, ?, ?, ?);",
        [req.userId, result.insertId, new Date(), new Date()]
      );
      return result.insertId;
    });
    return res.json({ status: "ok", taskid: taskId });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ status: "error", error: "internal error" });
  }
});

// Only tasks linked to the caller are visible.
tasksRoute.get("/:id", (req, res) => {
  db.query(
    "SELECT T.* FROM TASKS T JOIN EVENTS E ON E.TASK_ID = T.ID AND E.USER_ID = ? WHERE T.ID = ?",
    [req.userId, req.params.id],
    (err, results) => {
      if (err) {
        console.error(err);
        return res.status(500).json({ status: "error", error: "internal error" });
      }
      return res.json({ status: "ok", task: results });
    }
  );
});

module.exports = tasksRoute;
