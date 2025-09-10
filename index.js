import express from "express";
import "dotenv/config.js";

import connectToDB from "./Database/connection.js";

import { init } from "./src/routes.js";

const app = express();
const PORT = process.env.PORT || 5000;

init(express, app);

await connectToDB().then(() => {
  console.log("connected to DB");
});

app.listen(PORT, () => {
  console.log(`server is running on PORT ${PORT}`);
});
