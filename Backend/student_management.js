const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const path = require("path");
require("dotenv").config({ path: path.join(__dirname, ".env") });

const app = express();
const router = express.Router();

const PORT = process.env.PORT || 5000;

app.use(helmet());
app.use(express.json());
app.use(cors());

let students = [
    { id: 1, fullname: "MONISH", name: "MONISH", department: "CSE" },
    { id: 2, fullname: "JOHN", name: "JENIN", department: "AIDS" },
    { id: 3, fullname: "MADHAN", name: "MADHAN", department: "AIML" }
];

router.get("/", (req, res) => {
    res.status(200).json(students);
});

router.post("/", (req, res) => {
    const name = req.body.fullname || req.body.name;
    const newId = req.body.id ? Number(req.body.id) : (students.length > 0 ? Math.max(...students.map(s => s.id)) + 1 : 1);
    const newStudent = {
        id: newId,
        fullname: name || "",
        name: name || "",
        department: req.body.department || ""
    };
    students.push(newStudent);

    res.status(201).json({
        message: "Student added successfully",
        student: newStudent
    });
});

router.get("/:id", (req, res) => {
    const id = Number(req.params.id);

    const student = students.find(s => s.id === id);

    if (!student) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    res.status(200).json(student);
});

router.put("/:id", (req, res) => {
    const id = Number(req.params.id);

    const index = students.findIndex(s => s.id === id);

    if (index === -1) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    const updatedName = req.body.fullname || req.body.name || students[index].fullname || students[index].name;

    students[index] = {
        ...students[index],
        ...req.body,
        fullname: updatedName,
        name: updatedName,
        id: id
    };

    res.status(200).json({
        message: "Student updated successfully",
        student: students[index]
    });
});

router.delete("/:id", (req, res) => {
    const id = Number(req.params.id);

    const index = students.findIndex(s => s.id === id);

    if (index === -1) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    const deletedStudent = students.splice(index, 1);

    res.status(200).json({
        message: "Student deleted successfully",
        student: deletedStudent[0]
    });
});

app.use("/students", router);
app.use("/student", router);

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
