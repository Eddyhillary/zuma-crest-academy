const db = require("./db");

async function testConnection() {
  try {
    const connection = await db.getConnection();

    console.log("Database connected successfully!");

    connection.release();
    await db.end();
  } catch (error) {
    console.error("Database connection failed:", error.message);
    process.exit(1);
  }
}

testConnection();