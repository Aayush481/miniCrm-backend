const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const Admin =  require("../models/Admin");

require("dotenv").config();

mongoose.connect(process.env.MONGO_URI);

async function createAdmin(){
    const email = "aayush6b12@gmail.com";
    const password = "soniKmno4@";
    const hashedPassword = await bcrypt.hash(password,10)
    const admin = await Admin.create({
        email,
        password:hashedPassword,
    });
    console.log("Admin created:",admin.email);
    process.exit();

}

createAdmin();