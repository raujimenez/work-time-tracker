const db = require('../dbConnection');
const express = require('express');
const ManyTasksRoute = express.Router();

// POST /tasks/users/many {tasks: [ids]}: returns the caller's tasks among the given ids.
ManyTasksRoute.post('/many', (req, res) => {
    const tasks = req.body && req.body.tasks;
    if (!Array.isArray(tasks) || tasks.length === 0 || !tasks.every(Number.isInteger)) {
        return res.status(400).json({
            status: 'error',
            error: 'tasks not in array format'
        });
    }

    db.query(
        'SELECT T.* FROM TASKS T JOIN EVENTS E ON E.TASK_ID = T.ID AND E.USER_ID = ? WHERE T.ID IN (?)',
        [req.userId, tasks],
        (err, results) => {
            if (err) {
                console.error(err);
                return res.status(500).json({ status: 'error', error: 'internal error' })
            }
            return res.json({
                status: 'ok',
                tasks: results
            })
        }
    );
});

module.exports = ManyTasksRoute;
