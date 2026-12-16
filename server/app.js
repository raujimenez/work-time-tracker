const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');

const { requireAuth } = require('./auth');
const userRoute = require('./routes/user');
const loginRoute = require('./routes/login');
const tasksRoute = require('./routes/Tasks');
const userTaskRoute = require('./routes/UserTask');

const app = express();
const port = process.env.PORT || '3030';

app.use(cors({ origin: process.env.CLIENT_ORIGIN || 'http://localhost:3000' }));
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

app.use('/user', userRoute);
app.use('/login', loginRoute);
app.use('/tasks', requireAuth, tasksRoute);
app.use('/userTask', requireAuth, userTaskRoute);

app.listen(port, () => {
    console.log(`listening on localhost:${port}`);
});
