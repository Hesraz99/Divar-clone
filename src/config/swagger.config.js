const swaggerJsDoc = require("swagger-jsdoc");
const swaggerUiExpress = require("swagger-ui-express");

function swaggerConfig(app) {
  const swaggerDocument = swaggerJsDoc({
    swaggerDefinition: {
      info: {
        title: "Divar clone Backend",
        description: "An online store ",
        version: "1.0.0",
      },
    },
    apis: [],
  });
  app.use("/api-docs", swaggerUiExpress.serve, swaggerUiExpress.setup(swaggerDocument));

}

module.exports = {
  swaggerConfig,
};
