import { app } from "./app.js";
import { connectDb } from "./config/db.js";

let port = process.env.PORT || 5000;

try {
  connectDb();
  app.listen(port, () => {
    console.log("server is runnin on ", port);
  });
} catch (error) {
  console.error("server connection error", error.message);
}
