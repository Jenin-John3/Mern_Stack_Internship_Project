const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });
const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

let students = [
    { id: 1, name: 'John Doe' },
    { id: 2, name: 'Jane Smith' }
];

app.get('/', (req, res) => {
    res.send('Hello World!');
});

app.get('/about', (req, res) => {
    res.send('This is the About page!');
});

app.get('/student', (req, res) => {
    res.json(students);
});

app.post('/student', (req, res) => {
    const { name } = req.body;
    if (!name) {
        return res.status(400).json({ error: 'Name is required' });
    }
    const newStudent = {
        id: req.body.id || (students.length > 0 ? Math.max(...students.map(s => s.id)) + 1 : 1),
        name: name
    };
    students.push(newStudent);
    res.status(201).json({ message: 'Student added!', student: newStudent });
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
