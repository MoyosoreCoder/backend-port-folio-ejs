// import the express module
const express = require("express");

// declare a variable to call the express function
const app = express();

//view engine
app.set("view engine", "ejs");

app.use(express.urlencoded({ extended: false }));

app.use(express.static("public"));
// get method to get html page using render
app.get("/", (req, res) => {
  res.render("homepage");
});

app.get("/login", (req, res) => {
  res.render("login");
});

app.post("/register", (req, res) => {
  const validationCheck = [];
  if (!req.body.username) validationCheck.push("You must provide a username");

  if (!req.body.password) validationCheck.push("You must provide a password");

  if (typeof req.body.username !== "string") req.body.username == "";
  else req.body.username = req.body.username.trim();

  if (typeof req.body.password !== "string") req.body.password == "";
  else req.body.password = req.body.password.trim();

  if (req.body.username && req.body.username.length < 3)
    validationCheck.push("username cannot be less than 3 characters");

  if (req.body.username && req.body.username.length > 10)
    validationCheck.push("username cannot be greater than 10 characters");

  if (req.body.username && !req.body.username.match(/^[a-zA-Z0-9]+$/))
    validationCheck.push("username must contain letters and numbers");
  //console.log(req.body);
  //res.send("Thanking for creating account with us");
});
// server PORT number
PORT = 3000;

// app.listen to app
app.listen(PORT, () => {
  console.log(`app is running on view ${PORT}`);
});
