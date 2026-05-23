const express = require('express');
const mongoose = require('mongoose');
const cookie = require('cookie-parser');
const cors = require('cors');
const userRoutes = require('./src/routes/user.routes');

const app = express();

app.use(cors({
    origin: ['http://localhost:5500', 'http://127.0.0.1:5500', 'http://localhost:5501', 'http://127.0.0.1:5501'],
    credentials: true
}));
app.use(express.json());
app.use(cookie());

app.use('/user', userRoutes);
app.use('/user/login', userRoutes);
app.use('/', userRoutes);

module.exports = app;