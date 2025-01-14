// const express = require('express');
// const path = require('path');
// const app = express();
// const cors = require('cors');

// app.use(cors());
// app.use(express.static(path.join(__dirname, 'public')));
// app.use(express.json());

// const mysql = require('mysql');
// const connection = mysql.createConnection({
//     host: "jdbc:mysql://localhost:3306/webDevSM",
//     user: 'root',
//     password: 'password',
//     database: 'webDevSM'
// });
// connection.connect((err) => {
//     if (err) throw err;
//     console.log('Connected to MySQL!');
// });
// app.get('/export', (req, res) => {
//     connection.query('SELECT * FROM yourTable', (err, results) => {
//         if (err) throw err;
//         res.json(results);
//     });
// });
// app.post('/import', (req, res) => {
//     const data = req.body;
//     connection.query('INSERT INTO yourTable SET ?', data, (err, results) => {
//         if (err) throw err;
//         res.send('Data imported!');
//     });
// });
// app.listen(3000, () => {
//     console.log('Server running on port 3000');
// });