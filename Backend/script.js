const express = require('express');
const app=express();
const port=5500;

app.use(express.urlencoded({extended:true})); //Middleware
app.use(express.json());    //Middleware

app.get('/register',(req,res) =>{
    let {user,password} =req.query; // it is from query
    res.send(`Sucessfully get request done . Welcome ${user}`);
})

app.post('/register',(req,res) =>{
    let {user,password} =req.body;    // post request is mainly from body
    res.send(`Sucessfully POST request done Welcome ${user}`);
})

app.listen(port,() =>{
    console.log(`App is listening ${port}`);
});