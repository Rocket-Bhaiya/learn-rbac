const routes = require('express').Router();
const { getalldata, createdata } = require('./controller');

routes.get("/users", getalldata);
routes.post("/users", createdata);
// routes.get("/all-users", (req, res) => {
//   const users = require('./users.json');
//   res.json({ 
//     message: "Welcome to the User Management API",
//     user: req.user,
//     allUsers: users
//   });
// });
// routes.post("/all-users", (req, res) => {
//   res.json({ message: "User created successfully" });
// });
module.exports = routes;