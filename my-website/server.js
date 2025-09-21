const express = require("express");
const path = require("path");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");

const app = express();
const PORT = 3000;



// MongoDB models
const Contact = mongoose.model("Contact", {
  name: String,
  email: String,
  message: String
});

const User = mongoose.model("User", {
  username: String,
  email: String,
  password: String
});

// Middleware
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public"))); // serve CSS, JS, images

// Routes for pages
const pages = ["home","services","about","contact","login","signup"];
pages.forEach(page => {
    app.get(`/${page}`, (req, res) => {
        res.sendFile(path.join(__dirname,"public",`${page}.html`));
    });
});
app.get("/", (req,res) => res.sendFile(path.join(__dirname,"public","home.html")));

// Contact form POST
app.post("/contact", async (req,res)=>{
    try {
        await Contact.create(req.body);
        res.send("✅ Contact form submitted successfully!");
    } catch(err){
        res.status(500).send("❌ Error submitting contact form");
    }
});

// Signup form POST
app.post("/signup", async (req,res)=>{
    try {
        await User.create(req.body);
        res.send("✅ Signup successful!");
    } catch(err){
        res.status(500).send("❌ Error signing up");
    }
});

// Login form POST
app.post("/login", async (req,res)=>{
    const {email,password} = req.body;
    const user = await User.findOne({ email, password });
    if(user) res.send("✅ Login successful!");
    else res.status(401).send("❌ Invalid email or password");
});

// Start server
app.listen(PORT, ()=> console.log(`🚀 Server running at http://localhost:${PORT}`));
