# JavaScript + MySQL Browser Example

This project is now a single-file Express app. The server, environment setup, and MySQL connection logic are all in [src/index.js](src/index.js).

## 1. Install dependencies

```bash
npm install
```

## 2. Configure environment variables

Copy [.env.example](.env.example) to [.env](.env) and fill in your MySQL credentials:

```bash
cp .env.example .env
```

Environment variables used by the app:

- `DB_HOST`: MySQL server host
- `DB_PORT`: MySQL server port, default `3306`
- `DB_USER`: MySQL username
- `DB_PASSWORD`: MySQL password
- `DB_NAME`: database name
- `DB_TABLE`: table to display in the browser, default `students`
- `APP_PORT`: Express server port, default `3000`

## 3. Run the app

```bash
npm start
```

Then open:

```text
http://localhost:3000
```

## 4. What it does

When the app starts, it:

- loads environment variables from [.env](.env)
- connects to MySQL
- queries up to 50 rows from the table in `DB_TABLE`
- renders the results as an HTML table in the browser

The query used is:

```sql
SELECT * FROM your_table LIMIT 50;
```
