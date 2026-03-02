
const Client = require("../models/Client");
const sendEmail = require("../utils/email");

// Create a new client booking
exports.createClient = async (req, res) => {
  try {
    console.log("Incoming data:", req.body);
    const client = await Client.create(req.body);
    res.status(201).json(client);
  } catch (err) {
    console.error("Create client error:", err.message);
    res.status(400).json({ message: err.message });
  }
};

// Delete all clients
exports.deleteAllClients = async (req, res) => {
  try {
    await Client.deleteMany({});
    res.status(200).json({ message: "All client records deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Error deleting clients", error: err });
  }
};

// Get all clients
exports.getClient = async (req, res) => {
  try {
    const clients = await Client.find().sort({ createdAt: -1 });
    res.status(200).json(clients);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get client by ID
exports.getClientById = async (req, res) => {
  try {
    const client = await Client.findById(req.params.id);
    if (!client) {
      return res.status(404).json({ message: "Client not found" });
    }
    res.status(200).json(client);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};




exports.updateStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const client = await Client.findByIdAndUpdate(
      id,
      { status },
      { new: true }
    );

    if (!client) {
      return res.status(404).json({ message: "Client not found" });
    }

    // Prepare email subject and message
    let subject = "Booking Update";
    let message = "";
    let htmlMessage = "";

    switch (status) {
      case "Booked":
        message = `Hello ${client.name}, your booking has been accepted!`;
        htmlMessage = `<h2 style="color:green;">Booking Accepted</h2><p>Hello ${client.name}, your booking has been accepted!</p>`;
        break;
      case "Rejected":
        message = `Hello ${client.name}, unfortunately your booking has been rejected.`;
        htmlMessage = `<h2 style="color:red;">Booking Rejected</h2><p>Hello ${client.name}, unfortunately your booking has been rejected.</p>`;
        break;
      case "Completed":
        message = `Hello ${client.name}, your booking has been marked as completed. Thank you!`;
        htmlMessage = `<h2 style="color:blue;">Booking Completed</h2><p>Hello ${client.name}, your booking has been marked as completed. Thank you!</p>`;
        break;
      case "Contacted":
        message = `Hello ${client.name}, we have contacted you regarding your booking.`;
        htmlMessage = `<h2 style="color:orange;">Booking Contacted</h2><p>Hello ${client.name}, we have contacted you regarding your booking.</p>`;
        break;
      default:
        message = `Hello ${client.name}, your booking status is now: ${status}.`;
        htmlMessage = `<h2>Booking Update</h2><p>Hello ${client.name}, your booking status is now: ${status}.</p>`;
    }

    // Send email if client has an email address
    if (client.email) {
      await sendEmail(client.email, subject, message, htmlMessage);
    }

    res.json(client);
  } catch (err) {
    res.status(500).json({ message: "Error updating status", error: err });
  }
};