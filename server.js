const express = require('express');
const path = require('path');

const app = express();
const PORT = 5555;

app.use(express.static(__dirname));

// Simple auto-reload with minimal overhead
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, 'localhost', () => {
    console.log(`🚀 Server running at http://localhost:${PORT}`);
    console.log(`📁 Serving from ${__dirname}`);
    console.log(`Press Ctrl+C to stop`);
});
