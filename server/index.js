import dotenv from "dotenv";
dotenv.config({ quiet: true });

import http from "http";

import { app } from "./src/app.js";
import { connectDb } from "./src/config/db.config.js";

// ╔══════════════════════════════════════════╗
// ║     Server Listening & DB Connection     ║
// ╚══════════════════════════════════════════╝
const server = http.createServer(app);
const PORT = process.env.PORT || 6060;

(async () => {
  try {
    await connectDb();
    server.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  } catch (error) {
    console.error("An error occurred while running server", error);
    process.exit(1);
  }
})();
