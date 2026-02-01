const express = require('express');
const cors = require('cors');
const app = express();
const routes = require('./routes/index');

const connectDB = require('./config/db/mongo');

app.use(express.json());
app.use(cors());

connectDB();

app.use('/api/v1', routes);

module.exports = app;