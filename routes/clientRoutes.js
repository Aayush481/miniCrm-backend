const express = require("express");
const router = express.Router();

const {
  createClient,
  getClient,
  getClientById,
  updateStatus,
  deleteAllClients
} = require("../controllers/clientController");


router.post("/", createClient);

router.get("/", getClient);

router.get("/:id", getClientById);

router.put("/:id", updateStatus);

router.delete("/",deleteAllClients);

module.exports = router;