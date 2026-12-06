const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;

// Parse incoming JSON request bodies.
app.use(express.json());

// In-memory sample data. Data resets whenever the server restarts.
let students = [
  { id: 1, name: "Vedant", course: "BSc IT", age: 21 },
  { id: 2, name: "Rahul", course: "BSc IT", age: 20 },
  { id: 3, name: "Priya", course: "BCA", age: 21 }
];

let nextId = Math.max(0, ...students.map((student) => student.id)) + 1;

function validateStudent(body) {
  const errors = [];

  if (typeof body.name !== "string" || body.name.trim().length === 0) {
    errors.push("name must be a non-empty string");
  }

  if (typeof body.course !== "string" || body.course.trim().length === 0) {
    errors.push("course must be a non-empty string");
  }

  if (!Number.isInteger(body.age) || body.age <= 0) {
    errors.push("age must be a positive integer");
  }

  return errors;
}

// Basic health check.
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Student Management REST API is running."
  });
});

// GET all students.
app.get("/api/students", (req, res) => {
  res.status(200).json({
    success: true,
    count: students.length,
    data: students
  });
});

// GET one student by ID.
app.get("/api/students/:id", (req, res) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({
      success: false,
      message: "Student ID must be a positive integer."
    });
  }

  const student = students.find((item) => item.id === id);

  if (!student) {
    return res.status(404).json({
      success: false,
      message: `Student with ID ${id} was not found.`
    });
  }

  return res.status(200).json({
    success: true,
    data: student
  });
});

// POST a new student.
app.post("/api/students", (req, res) => {
  const errors = validateStudent(req.body || {});

  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      message: "Invalid student data.",
      errors
    });
  }

  const student = {
    id: nextId++,
    name: req.body.name.trim(),
    course: req.body.course.trim(),
    age: req.body.age
  };

  students.push(student);

  return res.status(201).json({
    success: true,
    message: "Student created successfully.",
    data: student
  });
});

// PUT replaces the editable fields of an existing student.
app.put("/api/students/:id", (req, res) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({
      success: false,
      message: "Student ID must be a positive integer."
    });
  }

  const studentIndex = students.findIndex((item) => item.id === id);

  if (studentIndex === -1) {
    return res.status(404).json({
      success: false,
      message: `Student with ID ${id} was not found.`
    });
  }

  const errors = validateStudent(req.body || {});

  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      message: "Invalid student data.",
      errors
    });
  }

  students[studentIndex] = {
    id,
    name: req.body.name.trim(),
    course: req.body.course.trim(),
    age: req.body.age
  };

  return res.status(200).json({
    success: true,
    message: "Student updated successfully.",
    data: students[studentIndex]
  });
});

// DELETE a student.
app.delete("/api/students/:id", (req, res) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({
      success: false,
      message: "Student ID must be a positive integer."
    });
  }

  const studentIndex = students.findIndex((item) => item.id === id);

  if (studentIndex === -1) {
    return res.status(404).json({
      success: false,
      message: `Student with ID ${id} was not found.`
    });
  }

  const [deletedStudent] = students.splice(studentIndex, 1);

  return res.status(200).json({
    success: true,
    message: "Student deleted successfully.",
    data: deletedStudent
  });
});

// Return JSON for malformed JSON request bodies.
app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
    return res.status(400).json({
      success: false,
      message: "Request body contains invalid JSON."
    });
  }

  console.error(err);
  return res.status(500).json({
    success: false,
    message: "Internal server error."
  });
});

// JSON response for unknown routes.
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route ${req.method} ${req.originalUrl} was not found.`
  });
});

app.listen(PORT, () => {
  console.log(`Student REST API running at http://localhost:${PORT}`);
  console.log("Press Ctrl+C to stop the server.");
});
