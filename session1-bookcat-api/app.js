// Server
const express = require('express');
const sql = require('mssql');
const app = express();
app.get('/', (req, res) => {
res.send('Welcome to the Book Category API');
});

// Route
app.get('/categories', (req, res) => {
res.json([
{ id: 1, name: 'Fiction' },
{ id: 2, name: 'Non-Fiction' },
{ id: 3, name: 'Biography' }
]);
});

app.get('/menu', (req, res) => {
res.json([
{'Milo': 3}
]);
});

app.get('/test', (req,res) => {
    res.send('testing');
});

app.get('/db-test', async (req, res) => {
try {
const pool = await sql.connect({
server: 'localhost',
port: 1433,
database: 'NPBookstore',
user: 'npbookstore_one',
password: 'oneone',
options: { trustServerCertificate: true },
});
const result = await pool.request()
.query('SELECT COUNT(*) AS Total FROM Author');
await pool.close();
res.json({ connected: true, authors: result.recordset[0].Total });
} catch (err) {
res.status(500).json({ connected: false, error: err.message });
}
});

app.listen(3000, () => {
console.log('Listening on port 3000');
});