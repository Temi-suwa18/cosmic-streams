const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(bodyParser.json());

// Mock database
let streams = [
    {
        id: 0,
        name: "Community Fund Stream",
        description: "Monthly allocation for DAO contributors.",
        status: "active",
        category: "Payroll"
    }
];

// Routes
app.get('/api/streams', (req, res) => {
    res.json(streams);
});

app.post('/api/streams', (req, res) => {
    const newStream = {
        id: streams.length,
        ...req.body,
        status: "active"
    };
    streams.push(newStream);
    res.status(201).json(newStream);
});

app.get('/api/streams/:id', (req, res) => {
    const stream = streams.find(s => s.id === parseInt(req.params.id));
    if (stream) {
        res.json(stream);
    } else {
        res.status(404).json({ error: "Stream not found" });
    }
});

app.listen(PORT, () => {
    console.log(`Cosmic Streams Backend running on http://localhost:${PORT}`);
});
