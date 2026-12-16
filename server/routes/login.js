const express = require('express');
const bcrypt = require('bcrypt');

const loginRoute = express.Router();
const db = require('../dbConnection.js');
const { signToken } = require('../auth');

// Compared against when the user does not exist, so timing doesn't reveal valid usernames.
const DUMMY_HASH = '$2b$10$n4F5JDOEXD.s9on0hdmx3Osg0WhoXd0h8cSIe4AA/RvyiuuAtwPOO';

const invalid = (res) =>
    res.status(401).json({ status: 'error', error: 'invalid credentials' });
const serverError = (res) =>
    res.status(500).json({ status: 'error', error: 'internal error' });

// POST /login {username, password} -> {status, token, user}
loginRoute.post('/', (req, res) => {
    const { username, password } = req.body || {};
    if (!username || !password || typeof username !== 'string' || typeof password !== 'string') {
        return invalid(res);
    }

    db.query(
        'SELECT U.ID, U.USERNAME, U.FIRST, U.LAST, U.EMAIL, L.PASSWORD FROM USER U JOIN USER_LOGIN L ON L.USER_ID = U.ID WHERE U.USERNAME = ?;',
        [username],
        (error, results) => {
            if (error) {
                console.error(error);
                return serverError(res);
            }
            const found = results.length > 0;
            const { PASSWORD: hash, ...user } = found ? results[0] : { PASSWORD: DUMMY_HASH };

            bcrypt.compare(password, hash, (err, result) => {
                if (err) {
                    console.error(err);
                    return serverError(res);
                }
                if (!found || !result) {
                    return invalid(res);
                }
                return res.json({ status: 'ok', token: signToken(user.ID), user });
            });
        }
    );
});

module.exports = loginRoute;
