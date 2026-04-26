
const express = require('express');
const app = express();

const userModel = require("./models/user.js");
const path = require('path');


//const cookieParser = require('cookie-parser');

app.set("view engine", "ejs");
app.use(express.json());

const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { hash } = require('crypto');

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));
//app.use(cookieParser());

app.get('/', (req, res) => {
    res.render('index');
});
app.post('/create', async (req, res) => {
    let { username, email, password, age ,City} = req.body;
    bcrypt.genSalt(10, (err, salt) => {
        bcrypt.hash(password, salt, async (err, hash) => {
            let createduser = await userModel.create({
                username,
                email,
                password: hash,
                age,
                City
            })
            let token = jwt.sign({ email }, "skdlfjkdslafk");//login
            res.cookie("token", token);
           res.render('login')
            //res.send(createduser);
        })
    })


});
app.get('/login', function (req, res) {
    res.render('login');
})



// Route to send the about.html file
app.get('/temple', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'temple.html'));
  
});

app.get('/stays', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'stays.html'));
   
  });

  app.get('/explore', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'explore.html'));
  });

  app.get('/history', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'history.html'));
  });




app.post('/login', async function (req, res) {
    let user = await userModel.findOne({ email: req.body.email });
    if (!user) return res.send("something went wrong !");

    bcrypt.compare(req.body.password, user.password, function (err, result) {
        if (result) {
          
            let token = jwt.sign({ email: user.email }, "skdlfjkdslafk");//login
            res.cookie("token", token);
            return res.render("home");

        }
        else res.send("wrong password and email ! Please enter correct password and email")
    })
})
app.get("/logout", function (req, res) {
    res.cookie("token", "");
    res.redirect('/');
})
app.listen(3000, ()=>{
    console.log("port running on local host 3000");
}); 