const db = require('../dbConnection');
const express = require('express');
const UserTaskRoute = express.Router();

// The user is always the authenticated one (req.userId), never taken from the body.
UserTaskRoute.post('/', (req, res) => {
    if (!req.body.taskid) {
        return res.status(400).json({
            status: 'error',
            error: 'invalid body'
        })
    }

    db.query('INSERT INTO EVENTS (USER_ID, TASK_ID, CREATED_ON, LAST_MODIFIED) VALUES ( ?, ?, ?, ?);',
        [req.userId, req.body.taskid, new Date(), new Date()],
        (err) => {
            if(err) {
                console.error(err);
                return res.status(500).json({
                    status: 'error',
                    error: 'internal error'
                })
            }
            return res.json({
                status: 'ok'
            })
        }
    )

})

UserTaskRoute.get('/', (req, res) => {
    db.query('SELECT * from EVENTS WHERE USER_ID = ?;',
        [req.userId],
        (err, results) => {
            if(err) {
                console.error(err);
                return res.status(500).json({
                    status: 'error',
                    error: 'internal error'
                });
            }
            return res.json({
                status: 'ok',
                events: results
            })
        }
    );

});

module.exports = UserTaskRoute;
