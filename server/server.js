import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";
import adminRoute from "./routes/adminRoute.js";
import blogRoute from './routes/blogRoute.js'


dotenv.config();

const app = express();
const PORT = process.env.PORT;

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({extended : true}))

// Ruute
app.use("/api/admin", adminRoute);
app.use("/api/blog", blogRoute);

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server Running in ${PORT}`);
  });
});
