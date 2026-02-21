'use strict';

const express = require('express');
const logger = require('morgan');
const RouteApp = require('./routes/app.route');

const app = express();
const port = 4000;

const route = new RouteApp();

// for logging
app.use(logger('dev'));
// for the response using json
app.use(express.json());

// route
app.use('/api', route.getRoutes());


app.listen(port, () => {
    console.log('🚀 server running on: http://localhost:4000');
});
