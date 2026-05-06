import "dotenv/config";
import express from "express";

import cors from "cors";

import db from "./app/models/index.js";

import authRoutes from "./app/routes/auth.routes.js";

import userRoutes from "./app/routes/user.routes.js";

const app = express();

const corsoptions = {
  origin: process.env.FRONTEND_URL || "http://localhost:5173",
};

app.use(cors(corsoptions));

app.use(express.json());

app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.json({ message: "Welcome to the Node.js JWT Authentication API." });
});

app.use("/api/auth", authRoutes);

app.use("/api/test", userRoutes);

const PORT = process.env.PORT || 3000;

db.sequelize.sync({ force: false }).then(() => {
  console.log("Database synchronized");
  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}.`);
  });
});
