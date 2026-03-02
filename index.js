const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const cors = require("cors");

dotenv.config();
connectDB();

const app = express();

app.use(cors());
app.use(express.json());

app.use((req, res, next) => {
  console.log("REQUEST:", req.method, req.url);
  next();
});


const emailRoutes = require("./routes/emailRoutes");
app.use("/api/sendEmail", emailRoutes);
app.use("/api/clients", require("./routes/clientRoutes"));
app.use("/api/admin", require("./routes/adminAuthRoutes"));

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
