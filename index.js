const express = require('express');
const app = express();

app.get('/' , (req , res) => {
  res.send("hello world");
});

app.get("/twitter" , (req, res) =>{
  res.send(" welcome to twitter");
});

app.get('/login' , (req , res) => {
  res.send("this is the login page");

});

app.get('/signup' , (req , res) =>{
  res.send("this is the signup page");
});


app.get('/signin' , (req , res) =>{
  res.send("this is the signin page");
});

app.get('/back' , (req , res) =>{
  res.send("this is the back page");
});


app.listen(3000 , () =>{
  console.log("the server is running on port 3000");
});