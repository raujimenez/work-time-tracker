const express = require('express');
const bcrypt = require('bcrypt');

const loginRoute = express.Router();
const db = require('../dbConnection.js');
const { signToken } = require('../auth');

const saltRounds = 10;

const invalid = (res) =>
    res.status(401).json({ status: 'error', error: 'invalid credentials' });
const serverError = (res) =>
    res.status(500).json({ status: 'error', error: 'internal error' });

// POST /login {username, password} -> {status, token, user}
loginRoute.post('/', (req, res) => {
    const { username, password } = req.body;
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
            if (results.length === 0) {
                return invalid(res);
            }
            const { PASSWORD: hash, ...user } = results[0];

            bcrypt.compare(password, hash, (err, result) => {
                if (err) {
                    console.error(err);
                    return serverError(res);
                }
                if (!result) {
                    return invalid(res);
                }
                return res.json({ status: 'ok', token: signToken(user.ID), user });
            });
        }
    );
});

// POST /login/register {username, password}: sets the password for an existing user
loginRoute.post('/register', (req, res) => {
    const { username, password } = req.body;
    if (!username || !password || typeof username !== 'string' || typeof password !== 'string') {
        return invalid(res);
    }

    db.query('SELECT ID FROM USER WHERE USERNAME = ?;', [username], (error, results) => {
        if (error) {
            console.error(error);
            return serverError(res);
        }
        if (results.length === 0) {
            return res.status(400).json({ status: 'error', error: 'invalid request' });
        }
        const userId = results[0].ID;
        bcrypt.genSalt(saltRounds, (err, salt) => {
            if (err) {
                console.error(err);
                return serverError(res);
            }
            bcrypt.hash(password, salt, (err2, hash) => {
                if (err2) {
                    console.error(err2);
                    return serverError(res);
                }
                db.query(
                    'INSERT INTO USER_LOGIN (USER_ID, PASSWORD, SALT) VALUES ( ?, ?, ?)',
                    [userId, hash, salt],
                    (err3) => {
                        if (err3) {
                            console.error(err3);
                            return res.status(400).json({ status: 'error', error: 'could not create login' });
                        }
                        return res.json({ status: 'ok' });
                    }
                );
            });
        });
    });
});

module.exports = loginRoute;
