require("dotenv").config();

const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.use((req,res,next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

app.use(express.static("public"));

app.get("/", (req, res) => {
    res.send("My week 2 API!");
});

app.post("/user", (req, res) => {
    const { name, email } = req.body;
    if ( !name || !email ) {
        return res.status(400).json({
        message: "Name and email are required" 
      });
     };
      res.json({
        message: `Hello, ${name}!`,
      });                                                             
});

app.get("/user/:id", (req, res) => {
    const id = req.params.id;
    res.send(`user ${id} profile`);
});

app.use((req, res) => {
    res.status(404).json({
        message: "Route not found"
     });
 });

app.listen(PORT, () => {
    console.log(`server running on port ${PORT}`);
});