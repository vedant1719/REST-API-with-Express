# Student Management REST API

A beginner-friendly REST API built with **Node.js** and **Express**. It demonstrates the four standard CRUD operations on one resource: students.

## Features

- `GET` all students
- `GET` one student by ID
- `POST` a student
- `PUT` an existing student
- `DELETE` a student
- JSON request and response bodies
- Input validation
- Correct `400`, `404`, `200`, and `201` status codes
- Helpful JSON error responses

## Requirements

- Node.js (LTS recommended)
- npm
- Postman or curl (for testing)

## Run locally

1. Extract this ZIP file.
2. Open the extracted `student-management-rest-api` folder in VS Code.
3. Open the VS Code terminal in that folder.
4. Install dependencies:

   ```bash
   npm install
   ```

5. Start the API:

   ```bash
   npm start
   ```

6. The server runs at:

   `http://localhost:3000`

For automatic restart while developing, use `npm run dev` (Node.js 18.11+).

## API endpoints

| Method | Endpoint | Description | Success status |
|---|---|---|---:|
| GET | `/api/students` | Get all students | 200 |
| GET | `/api/students/:id` | Get a student by ID | 200 |
| POST | `/api/students` | Create a student | 201 |
| PUT | `/api/students/:id` | Replace a student's details | 200 |
| DELETE | `/api/students/:id` | Delete a student | 200 |

The root endpoint `GET /` is a simple health check.

## Example requests

### Get all students

```bash
curl http://localhost:3000/api/students
```

### Get one student

```bash
curl http://localhost:3000/api/students/1
```

### Create a student

```bash
curl -X POST http://localhost:3000/api/students \
  -H "Content-Type: application/json" \
  -d '{"name":"Amit","course":"BSc IT","age":22}'
```

### Update a student

```bash
curl -X PUT http://localhost:3000/api/students/1 \
  -H "Content-Type: application/json" \
  -d '{"name":"Vedant Kamble","course":"BSc IT","age":22}'
```

### Delete a student

```bash
curl -X DELETE http://localhost:3000/api/students/1
```

## Validation and status codes

- `200 OK`: Request succeeded.
- `201 Created`: Student was created.
- `400 Bad Request`: Invalid ID, missing fields, invalid field types, or malformed JSON.
- `404 Not Found`: Student ID or route does not exist.
- `500 Internal Server Error`: Unexpected server error.

POST and PUT require this JSON shape:

```json
{
  "name": "Amit",
  "course": "BSc IT",
  "age": 22
}
```

`name` and `course` must be non-empty strings. `age` must be a positive integer.

## Data storage note

This assignment version stores students in an in-memory JavaScript array. Data is reset to the sample records whenever the server restarts. A database is intentionally not included because the brief only asks for a basic Express REST API.

## Project structure

```text
student-management-rest-api/
├── server.js
├── package.json
├── README.md
└── .gitignore
```

## GitHub submission

Create a **public** GitHub repository and upload `server.js`, `package.json`, `README.md`, and `.gitignore`. Do not upload `node_modules`; reviewers can recreate it with `npm install`.
