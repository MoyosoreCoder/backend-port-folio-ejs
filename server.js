// import the express module
const express = require("express");

// declare a variable to call the express function
const app = express();

//view engine
app.set("view engine", "ejs");

// declaration used to access the user data, req.body
app.use(express.urlencoded({ extended: false }));

//to access the simple css
app.use(express.static("public"));

// get method to get html file using render
app.get("/", (req, res) => {
  res.render("homepage");
});
app.get("/login", (req, res) => {
  res.render("login");
});
app.post("/register", (req, res) => {
  //work of the express.urlencoded
  console.log(req.body);
  res.send("Thanking for creating account with us");
});

// server PORT number
PORT = 3000;
// app.listen to app
app.listen(PORT, () => {
  console.log(`app is running on view ${PORT}`);
});
