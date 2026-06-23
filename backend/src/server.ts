import dotenv from "dotenv";

dotenv.config();

import app from "./app";

import { connectDB } from "./config/db";
import { seedUsers } from "./seeds/seed";
import { seedProducts } from "./seeds/seedProducts";

const start = async () => {
  await connectDB();
  await seedUsers();
  await seedProducts();

  app.listen(process.env.PORT, () => {
    console.log(`Server running`);
  });
};

start();
