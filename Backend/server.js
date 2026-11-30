const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });
const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

let students = [
    { id: 1, name: 'John Doe', fullname: 'John Doe', department: 'CSE' },
    { id: 2, name: 'Jane Smith', fullname: 'Jane Smith', department: 'IT' }
];

app.get('/', (req, res) => {
    res.send('Hello World!');
});

app.get('/about', (req, res) => {
    res.send('This is the About page!');
});

app.get(['/student', '/students'], (req, res) => {
    res.json(students);
});

app.post(['/student', '/students'], (req, res) => {
    const name = req.body.name || req.body.fullname;
    if (!name) {
        return res.status(400).json({ error: 'Name is required' });
    }
    const newStudent = {
        id: req.body.id ? Number(req.body.id) : (students.length > 0 ? Math.max(...students.map(s => s.id)) + 1 : 1),
        name: name,
        fullname: name,
        department: req.body.department || ''
    };
    students.push(newStudent);
    res.status(201).json({ message: 'Student added!', student: newStudent });
});

app.get(['/student/:id', '/students/:id'], (req, res) => {
    const id = parseInt(req.params.id);
    const student = students.find(s => s.id === id);
    if (!student) {
        return res.status(404).json({ error: 'Student not found' });
    }
    res.json(student);
});

app.put(['/student/:id', '/students/:id'], (req, res) => {
    const id = parseInt(req.params.id);
    const student = students.find(s => s.id === id);

    if (!student) {
        return res.status(404).json({ error: 'Student not found' });
    }

    const name = req.body.name || req.body.fullname || student.name;
    student.name = name;
    student.fullname = name;
    if (req.body.department) {
        student.department = req.body.department;
    }

    res.json({ message: 'Student updated successfully!', student: student });
});

app.delete(['/student/:id', '/students/:id'], (req, res) => {
    const id = parseInt(req.params.id);
    const index = students.findIndex(s => s.id === id);

    if (index === -1) {
        return res.status(404).json({ error: 'Student not found' });
    }

    const deleted = students.splice(index, 1);
    res.json({ message: 'Student deleted successfully!', student: deleted[0] });
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
