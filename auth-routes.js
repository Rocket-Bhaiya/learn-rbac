const routes = require('express').Router();
const allUsersRoutes = require('./all-users');
const userRoutes = require('./users');
routes.use('/all-users', allUsersRoutes);
routes.use('/users', userRoutes);
module.exports = routes;