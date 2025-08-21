import swaggerAutogen from "swagger-autogen";
import path from "path";  // Asegúrate de importar 'path'

const doc = {
  info: {
    title: "Auth Service API",
    description: "Automatically generated API docs Swagger",
    version: "1.0.0",
  },
  host: "localhost:6001",
  schemes: ["http"],
};

const outputFile = path.resolve(__dirname, "./swagger-output.json"); // RUTA ABSOLUTA
const endpointsFiles = [path.resolve(__dirname, "./routes/auth.router.ts")];  // RUTA ABSOLUTA

swaggerAutogen()(outputFile, endpointsFiles, doc);
