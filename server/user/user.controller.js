const express = require("express");
const app = express();
const user = require("./user.service.js");

app.post("/adduser", addUser);
module.exports = app;

function addUser(req, res, next) {
  user
    .addUser(req, res, next)
    .then((ok) =>
      ok ? res.json(ok) : res.status(400).json({ message: "not ok" })
    )
    .catch((err) => next(err));
}
