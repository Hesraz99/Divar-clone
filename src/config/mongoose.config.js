const mongoose = require("mongoose");
const dotenv = require("dotenv");

dotenv.config();
mongoose
  .connect(process.env.mongodb)
  .then(() => {
    console.log("mongodb conected ");
  })
  .catch((err) => {
    console.log(`mongodb couldnt connect: ${err?.message} `);
  }); 
