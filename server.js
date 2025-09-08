// import the express module
// which define routes post, get, delete...
const express = require("express");

// declare a variable to call the express function
const app = express();
//view engine
app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: false }));
app.use(express.static("public"));
// get method to get htmlusing render
app.get("/", (req, res) => {
  res.render("homepage");
});
app.get("/login", (req, res) => {
  res.render("login");
});
app.post("/register", (req, res) => {
  console.log(req.body);
  res.send("Thanking for creating account with us");
});
// server PORT number
PORT = 3000;
// app.listen to app
app.listen(PORT, () => {
  console.log(`app is running on view ${PORT}`);
});
