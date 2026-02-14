const express = require("express");
const dotenv = require("dotenv");
const { swaggerConfig } = require("./src/config/swagger.config");
async function main() {
  const app = express();
  dotenv.config({});
  const port = process.env.PORT;
  require("./src/config/mongoose.config");
  swaggerConfig(app);
  app.use(express.urlencoded({ extended: true }));
  app.use(express.json());
  app.listen(port, () => {
    console.log(`server is running on  ${port}`);
  });
}

main();
