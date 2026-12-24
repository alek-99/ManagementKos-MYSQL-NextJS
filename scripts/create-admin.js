import mysql from "mysql2/promise";
import bcrypt from "bcryptjs";

async function createAdmin() {
  const db = await mysql.createConnection({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT || 3306),
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
  });

  try {
    const nama = "Administrator";
    const email = "admin@managementkos.com";
    const password = "admin12345";

    const hashedPassword = await bcrypt.hash(password, 12);

    await db.execute(
      `INSERT INTO users
        (nama, email, password, role, status)
       VALUES (?, ?, ?, 'admin', 'aktif')
       ON DUPLICATE KEY UPDATE
         nama = VALUES(nama),
         password = VALUES(password),
         role = 'admin',
         status = 'aktif'`,
      [nama, email, hashedPassword]
    );

    console.log("Admin berhasil dibuat!");
    console.log("Email:", email);
    console.log("Password:", password);
  } catch (error) {
    console.error(error);
  } finally {
    await db.end();
  }
}

createAdmin();