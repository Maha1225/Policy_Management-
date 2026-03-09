const express = require("express");
const mongoose = require("mongoose");

const policyRoutes = require("./routes/policyRoutes");
const logger = require("./middleware/logger");

const app = express();

app.use(express.json());

app.use(logger);

mongoose.connect("mongodb://127.0.0.1:27017/insuranceDB")
.then(() => {
  console.log("MongoDB Connected");
})
.catch((err) => {
  console.log(err);
});

app.use("/api", policyRoutes);

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});