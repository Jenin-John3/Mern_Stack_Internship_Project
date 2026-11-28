const express = require('express');
const cors = require('cors');
const app = express();
const port = 3000;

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
    const newStudent = {
        id: req.body.id,
        name: req.body.name
    };
    students.push(newStudent);
    res.json({ message: 'Student added!', student: newStudent });
});

app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});
