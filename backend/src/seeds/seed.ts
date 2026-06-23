import bcrypt from "bcrypt";

import { User } from "../models/User";

export const seedUsers = async () => {
  const adminExists = await User.findOne({
    email: "admin@test.com",
  });

  if (!adminExists) {
    await User.create({
      email: "admin@test.com",

      password: await bcrypt.hash("123456", 10),

      role: "admin",

      tenantId: "tenant-a",
    });
  }

  const cashierExists = await User.findOne({
    email: "cashier@test.com",
  });

  if (!cashierExists) {
    await User.create({
      email: "cashier@test.com",
      password: await bcrypt.hash("123456", 10),
      role: "cashier",
      tenantId: "tenant-a",
    });
  }
  const cashier2Exists = await User.findOne({
    email: "cashier2@test.com",
  });

  if (!cashier2Exists) {
    await User.create({
      email: "cashier2@test.com",
      password: await bcrypt.hash("123456", 10),
      role: "cashier",
      tenantId: "tenant-a",
    });
  }
};
