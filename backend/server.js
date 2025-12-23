require("dotenv").config();

const express = require("express");
const cors = require("cors");
const loginRoute = require("./Routes/loginRoute");
const app = express();

app.use(cors());
app.use(express.json());

// ใช้ Route
app.use("/", loginRoute);

const PORT = process.env.PORT || 4500;

app.listen(PORT, () => {
  console.log("Server running on port " + PORT);
});