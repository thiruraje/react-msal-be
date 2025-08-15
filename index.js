const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 4000;

// Allow requests from React
app.use(cors());

// Example API endpoint
app.get('/api/data', (req, res) => {
    const values = ["Apple", "Banana", "Orange", "Grapes"];
    res.json(values);
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
