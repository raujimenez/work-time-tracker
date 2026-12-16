const db = require('../dbConnection');
const express = require('express');
const UserTaskRoute = express.Router();

// Events are created together with their task in POST /tasks.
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
