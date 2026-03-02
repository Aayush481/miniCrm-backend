const { json } = require("express");
const Admin = require("../models/Admin");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

exports.loginAdmin = async (req,res)=>{
    const {email , password} = req.body ;
    const admin = await Admin.findOne({email});
    if(!admin){
        return res.status(401).json({message : "Invalid Credentials"});

    }
    const isMatch = await bcrypt.compare(password,admin.password);
    if(!isMatch){
         return res.status(401).json({message : "Invalid Credentials"}); 
    }

    const token = jwt.sign(
        {id:admin._id,role:"admin"},
        process.env.JWT_SECRET,
        {expiresIn : "7d"}
    );

    res.json({
        token,
        admin:{email:admin.email}
    });
};
