import dotenv from "dotenv";
dotenv.config({ quiet: true });

import express from "express";
import morgan from "morgan";
import cors from "cors";
import { router } from "./routes/index.js";
import { routeNotFound, errorHandler } from "./middlewares/index.js";

/** _____ Create "Express" Instance _____ */
const app = express();

/** _____ Middlewares _____ */
const allowedOrigins = ["http://localhost:6060"];
const corsOptions = {
  origin: function (origin, callback) {
    if (allowedOrigins.indexOf(origin) !== -1 || !origin) {
      callback(null, true);
    } else {
      callback(new Error("Not allowed by CORS"));
    }
  },
  methods: "GET,HEAD,PUT,PATCH,POST,DELETE",
  credentials: true,
  optionsSuccessStatus: 204,
};

app.use(cors(corsOptions));
app.use(
  morgan("dev", {
    skip: function (req) {
      return req.url === "/favicon.ico";
    },
  })
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/public", express.static("public"));

/** _____ Testing Route _____ */
app.route("/").get((req, res) => {
  res.setHeader(
    "Cache-Control",
    "no-store, no-cache, must-revalidate, proxy-revalidate"
  );
  res.setHeader("Pragma", "no-cache");
  res.setHeader("Expires", "0");

  return res.send(
    "<h1 style='display: flex; justify-content: center;   align-items: center; font-size:9rem; margin-top:10rem;'>Server is running.</h1>"
  );
});

/** _____ Handle favicon.ico requests to prevent 404 errors _____ */
app.get("/favicon.ico", (req, res) => res.status(204).send());

/** _____ All Routes _____ */
app.use("/api", router);

/** _____ Error Handling Middlewares _____ */
app.use(routeNotFound);
app.use(errorHandler);

export { app };
