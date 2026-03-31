require("dotenv").config();
const express = require("express");
const mysql = require("mysql2/promise");
const app = express();
const port = Number(process.env.APP_PORT || 3000);

function createDbConnection() {
  return mysql.createConnection({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT || 3306),
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
  });
}

app.get("/", async (_req, res) => {
  const tableName = process.env.DB_TABLE;

  try {
    connection = await createDbConnection();
    const [rows] = await connection.query(
      `SELECT * FROM \`${tableName}\` LIMIT 50`
    );
    const columnNames = Object.keys(rows[0]) || {};

    const headerHtml = columnNames
      .map((columnName) => `<th>${columnName}</th>`)
      .join("");

    const bodyHtml = rows
      .map((row) => {
        const cells = columnNames
          .map((columnName) => `<td>${row[columnName]}</td>`)
          .join("");
        return `<tr>${cells}</tr>`;
      })
      .join("");

    const tableHtml = rows.length
      ? `<table><thead><tr>${headerHtml}</tr></thead><tbody>${bodyHtml}</tbody></table>`
      : `<p>No records found in table: <strong>${tableName}</strong></p>`;

    res.send(`<!doctype html>
      <html lang="en">
        <head>
          <meta charset="utf-8" />
          <meta name="viewport" content="width=device-width, initial-scale=1" />
          <title>MySQL Records</title>
        </head>
        <body>
          <section class="wrap">
            <h1>MySQL Records</h1>
            <div>Table: <strong>${tableName}</strong></div>
            <div>${tableHtml}</div>
          </section>
        </body>
      </html>`);
  } catch (error) {
    res.status(500).send(`Database error: ${error.message}`);
  } finally {
    if (connection) {
      await connection.end();
    }
  }
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
