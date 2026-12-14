const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const galleryRouter = require("./routes/gallery.js");
const authenticationRouter = require("./routes/authentication.js");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/gallery", galleryRouter);
app.use("/authentication", authenticationRouter);

const mongoURL = "mongodb://localhost:27017/gallery";
async function startServer() {
  try {
    await mongoose.connect(mongoURL);
    console.log("Connected to MongoDB")

    app.listen(3000, () => console.log("Listening on port 3000"));
  } catch (err) {
    console.error("DB connection failed:", err.message);
    process.exit(1);
  }
}

startServer()
