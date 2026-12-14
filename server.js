import app from "./src/app.js";
import dotenv from "dotenv";
import connectToDB from "./src/config/db.js";
const port = process.env.PORT || 3000;
dotenv.config({
  path: "./.env",
});
connectToDB();

app.listen(port, () => {
  console.log(`App is running on PORT http//localhost:${port}`);
});
