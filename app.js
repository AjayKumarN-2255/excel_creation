const express = require('express');
const { downloadExcel, downloadExcelWholeMonth } = require('./download');
const app = express();
const PORT = 3000;



// Route
app.get('/download', downloadExcel);

// Route
app.get('/monthly-download', downloadExcelWholeMonth);

// Basic Landing Page
app.get('/', (req, res) => {
    res.send('<h1>Excel Generator</h1><a href="/download">Click here to Download Excel</a>');
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});