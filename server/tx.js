const db = require('./dbConnection');

// Runs work(conn) inside a transaction. work must return a promise using conn.promise-style helpers.
// conn is a mysql2 callback-API connection; use the q() helper below for queries.
const q = (conn, sql, params) =>
    new Promise((resolve, reject) =>
        conn.query(sql, params, (err, result) => (err ? reject(err) : resolve(result))));

const withTransaction = (work) =>
    new Promise((resolve, reject) => {
        db.getConnection((err, conn) => {
            if (err) return reject(err);
            const done = (fn, value) => { conn.release(); fn(value); };
            conn.beginTransaction(async (err2) => {
                if (err2) return done(reject, err2);
                try {
                    const result = await work((sql, params) => q(conn, sql, params));
                    conn.commit((err3) => {
                        if (err3) return conn.rollback(() => done(reject, err3));
                        done(resolve, result);
                    });
                } catch (e) {
                    conn.rollback(() => done(reject, e));
                }
            });
        });
    });

module.exports = { withTransaction };
