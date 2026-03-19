const express = require('express');
const app = express();

const PORT = 3000;

// Serve static files (your HTML page)
app.use(express.static('public'));

// ➕ ADD
app.get('/add', (req, res) => {
    const n1 = Number(req.query.num1);
    const n2 = Number(req.query.num2);
    res.send("Result = " + (n1 + n2));
});

// ➖ SUBTRACT
app.get('/sub', (req, res) => {
    const n1 = Number(req.query.num1);
    const n2 = Number(req.query.num2);
    res.send("Result = " + (n1 - n2));
});

// ✖ MULTIPLY
app.get('/mul', (req, res) => {
    const n1 = Number(req.query.num1);
    const n2 = Number(req.query.num2);
    res.send("Result = " + (n1 * n2));
});

// ➗ DIVIDE
app.get('/div', (req, res) => {
    const n1 = Number(req.query.num1);
    const n2 = Number(req.query.num2);

    if (n2 === 0) {
        return res.send("Cannot divide by 0");
    }

    res.send("Result = " + (n1 / n2));
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});