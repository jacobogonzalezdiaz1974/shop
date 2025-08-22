/**
 * This is not a production server yet!
 * This is only a minimal backend to get started.
 */

import express from "express";
import * as path from "path";
import cors from "cors";
import proxy from "express-http-proxy";
import morgan from "morgan";

import cookieParser from "cookie-parser";
import rateLimit from 'express-rate-limit';


const app = express();
app.use(
  cors({
    origin: ["http://localhost:3000"],
    allowedHeaders: ["Authorization", "Content-Type"],
    credentials: true,
  })
);
app.use(morgan("dev"));
app.use(express.json({ limit: "100mb" }));
app.use(express.urlencoded({ limit: "100mb", extended: true }));
app.use(cookieParser());
app.set("trust proxy", 1);


// Esta es la función keyGenerator que ahora acepta el objeto request completo
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,  // 15 minutos
  max: (req: any) => (req.user ? 1000 : 100),  // Límite diferente para usuarios autenticados
  message: { error: "Too many requests, please try again later." },
  standardHeaders: true,
  legacyHeaders: false,
  keyGenerator: (req: any) => {
    // Extraemos la IP desde el request para manejar IPv4 e IPv6
    return req.ip;  // o req.connection.remoteAddress si lo prefieres
  },
});


app.use(limiter);

app.use("/assets", express.static(path.join(__dirname, "assets")));

app.get("/getaway-health", (req, res) => {
  res.send({ message: "Welcome to api-gateway!" });
});

app.use("/", proxy("http://localhost:6001"));

const port = process.env.PORT || 8080;
const server = app.listen(port, () => {

  console.log(`Listening at http://localhost:${port}/api`);
});
server.on("error", console.error);
