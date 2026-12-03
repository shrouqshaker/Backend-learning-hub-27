import swaggerJsdoc from "swagger-jsdoc";
import path from "path";

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Sindbad's Treasure Vault API",
      version: "1.0.0",
      description: "Assessment API",
    },
    servers: [{ url: "http://localhost:3000" }],
    components: {
      securitySchemes: {
        bearerAuth: { type: "http", scheme: "bearer", bearerFormat: "JWT" },
      },
    },
  },
  apis: [path.join(__dirname, "../routes/*.{ts,js}").replace(/\\/g, "/")],
};

export const swaggerSpec = swaggerJsdoc(options);
