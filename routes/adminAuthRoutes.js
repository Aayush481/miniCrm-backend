const express = require("express");
const adminProtect = require("../middleware/adminAuth");
const { getClient } = require("../controllers/clientController"); 
const { loginAdmin } = require("../controllers/adminAuthController");

const router = express.Router();

router.post("/login", loginAdmin);
router.get("/clients", adminProtect, getClient); 

module.exports = router;