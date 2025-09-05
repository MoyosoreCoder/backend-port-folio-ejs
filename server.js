// import the express module
// which define routes post, get, delete...
const express = require("express");

// declare a variable to call the express function
const app = express();

// get method to send response
app.get("/", (req, res) => {
  res.send("Hello, welcome to this cool backend app!!!");
});

// app.listen to listen to express module
app.listen(3000);
