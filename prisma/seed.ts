import "dotenv/config";
import { PrismaClient } from "../src/generated/prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const adminPassword = await bcrypt.hash("admin123", 10);
  const kasirPassword = await bcrypt.hash("kasir123", 10);

  await prisma.user.upsert({
    where: { email: "admin@bengkel.com" },
    update: { name: "Admin Bengkel", role: "Admin" },
    create: {
      name: "Admin Bengkel",
      email: "admin@bengkel.com",
      password: adminPassword,
      role: "Admin",
    },
  });

  await prisma.user.upsert({
    where: { email: "kasir@bengkel.com" },
    update: { name: "Kasir Bengkel", role: "Kasir" },
    create: {
      name: "Kasir Bengkel",
      email: "kasir@bengkel.com",
      password: kasirPassword,
      role: "Kasir",
    },
  });

  const services = [
    { name: "Servis Ringan", price: 50000 },
    { name: "Ganti Oli", price: 35000 },
    { name: "Tune Up", price: 150000 },
    { name: "Servis Rem", price: 75000 },
  ];

  for (const service of services) {
    await prisma.service.upsert({
      where: { name: service.name },
      update: { price: service.price },
      create: service,
    });
  }

  const spareparts = [
    { name: "Oli Mesin", stock: 20, price: 65000 },
    { name: "Kampas Rem", stock: 15, price: 45000 },
    { name: "Busi", stock: 30, price: 25000 },
    { name: "Filter Udara", stock: 10, price: 55000 },
  ];

  for (const sparepart of spareparts) {
    await prisma.sparepart.upsert({
      where: { name: sparepart.name },
      update: { stock: sparepart.stock, price: sparepart.price },
      create: sparepart,
    });
  }

  console.log("Seed berhasil: 2 user, 4 service, 4 sparepart.");
}

main()
  .catch((error) => {
    console.error("Seed gagal:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
