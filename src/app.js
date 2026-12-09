const http = require("http");

//const uuid = require("uuid");
//console.log(uuid.v4());

//const server = http.createServer((req, res) => {
//  res.statusCode = 200;
//  res.setHeader("Content-Type", "text/html");
//  res.end("<h1>Hello Rukky!</h1>");
//});

//server.listen(3000, "127.0.0.1", () => {
  //console.log("Server running...");
//});


const express = require('express');
const app = express();
const PORT = 3000;

app.get('/', (req, res) => {
  res.send('<h1>Hello, Ity !</h1>');
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});