const routes = require('express').Router();
const authRoutes = require('./auth-routes');
const middleware = require('./middleware');
// Example route
routes.get('/api', (req, res) => {
  res.json({ message: 'This is an example route' });
});
routes.use('/api/auth', middleware, authRoutes);

module.exports = routes;