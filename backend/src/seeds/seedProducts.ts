import { Product } from "../models/Product";

export const seedProducts = async () => {
  const count = await Product.countDocuments({
    tenantId: "tenant-a",
  });

  if (count > 0) return;

  await Product.insertMany([
    {
      name: "Coca Cola 1L",
      sku: "COCA-001",
      salePrice: 15000,
      costPrice: 10000,
      stock: 50,
      tenantId: "tenant-a",
    },

    {
      name: "Pepsi 1L",
      sku: "PEPSI-001",
      salePrice: 14000,
      costPrice: 9500,
      stock: 40,
      tenantId: "tenant-a",
    },

    {
      name: "Fanta 1L",
      sku: "FANTA-001",
      salePrice: 13000,
      costPrice: 9000,
      stock: 35,
      tenantId: "tenant-a",
    },

    {
      name: "Sprite 1L",
      sku: "SPRITE-001",
      salePrice: 13000,
      costPrice: 8500,
      stock: 30,
      tenantId: "tenant-a",
    },

    {
      name: "Snickers",
      sku: "SNICK-001",
      salePrice: 8000,
      costPrice: 5000,
      stock: 100,
      tenantId: "tenant-a",
    },

    {
      name: "Mars",
      sku: "MARS-001",
      salePrice: 7000,
      costPrice: 4500,
      stock: 100,
      tenantId: "tenant-a",
    },

    {
      name: "Lay's Classic",
      sku: "LAYS-001",
      salePrice: 12000,
      costPrice: 7500,
      stock: 60,
      tenantId: "tenant-a",
    },

    {
      name: "Red Bull",
      sku: "RB-001",
      salePrice: 18000,
      costPrice: 12000,
      stock: 25,
      tenantId: "tenant-a",
    },
    {
      name: "Lipton",
      sku: "Lipton-001",
      salePrice: 12000,
      costPrice: 7500,
      stock: 60,
      tenantId: "tenant-a",
    },

    {
      name: "Cheers",
      sku: "Cheers-001",
      salePrice: 18000,
      costPrice: 12000,
      stock: 25,
      tenantId: "tenant-a",
    },
  ]);

  console.log("✅ Products seeded");
};