const express = require('express');
const fs = require('fs');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = 9000; 
const DATA_FILE = 'transactions.json';

app.use(cors());
app.use(express.json());
app.use(express.static(__dirname));

const readData = () => {
    if (!fs.existsSync(DATA_FILE)) return [];
    try { return JSON.parse(fs.readFileSync(DATA_FILE)); } catch (e) { return []; }
};

const writeData = (data) => fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));

// Route login telah dihapus

app.get('/api/transactions', (req, res) => res.json(readData()));

app.post('/api/transactions', (req, res) => {
    const d = readData(); d.push(req.body); writeData(d);
    res.status(201).json({ message: 'Saved', data: req.body });
});

app.put('/api/transactions/:id', (req, res) => {
    const d = readData(); const idx = d.findIndex(t => t.id === req.params.id);
    if (idx !== -1) { d[idx] = { ...d[idx], ...req.body }; writeData(d); res.json({ msg: 'Updated' }); }
    else res.status(404).json({ msg: 'Not found' });
});

app.delete('/api/transactions/:id', (req, res) => {
    let d = readData(); const startLen = d.length;
    d = d.filter(t => t.id !== req.params.id);
    if (d.length !== startLen) { writeData(d); res.json({ msg: 'Deleted' }); }
    else res.status(404).json({ msg: 'Not found' });
});

app.listen(PORT, () => console.log(`Server running on Port ${PORT}`));