'use strict';

const express = require('express');
const HandlerUser = require('../handler/user.handler');

class RouteApp {
    constructor() {
        this.route =  express.Router();
        this.userHandler = new HandlerUser();
        this.initializeRoute();
    }

    initializeRoute = () => {
        this.route.get('/users', this.userHandler.Index);
        this.route.post('/users', this.userHandler.Create);
        this.route.get('/users/:id', this.userHandler.Show);
        this.route.patch('/users/:id', this.userHandler.Update);
        this.route.delete('/users/:id', this.userHandler.Delete);
    }

    getRoutes = () => {
        return this.route;
    }
}

module.exports = RouteApp;
