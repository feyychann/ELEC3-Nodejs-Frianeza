# N5: REST-style Courses API

A simple REST-style API for **courses**, built with Node.js's built-in `http` module.
Data is stored in an array in memory (no database), so it resets whenever the server restarts.

## How to run

```bash
cd n5-api
node server.js     
```

The server runs at `http://localhost:3000`.

## Course object

```json
{ "id": 1, "title": "Web Development", "instructor": "Prof. Santos", "units": 3 }
```

`title` and `instructor` are required strings. `units` is an optional number.

## Endpoints

| Method | Endpoint            | What it does                                   | Success status |
|--------|---------------------|------------------------------------------------|----------------|
| GET    | `/api/courses`      | Returns all courses                            | 200 OK         |
| GET    | `/api/courses/:id`  | Returns one course by id                       | 200 OK         |
| POST   | `/api/courses`      | Adds a new course from the JSON body           | 201 Created    |
| PUT    | `/api/courses/:id`  | Updates an existing course from the JSON body  | 200 OK         |
| DELETE | `/api/courses/:id`  | Removes a course                               | 200 OK         |

## Error responses (all JSON)

| Status | When                                                              |
|--------|-------------------------------------------------------------------|
| 400    | Invalid JSON, or missing/invalid `title`, `instructor`, `units`   |
| 404    | Course id does not exist, or the route does not exist             |
| 405    | HTTP method not supported on that endpoint                        |
| 500    | Unexpected server error                                           |

Example 404 body: `{ "message": "Course with id 99 not found" }`

## Example requests (PowerShell)

```powershell
# Get all courses
irm http://localhost:3000/api/courses

# Get one course
irm http://localhost:3000/api/courses/1

# Add a course
irm -Method Post http://localhost:3000/api/courses -ContentType "application/json" -Body '{"title":"Networking","instructor":"Prof. Lim","units":3}'

# Update a course
irm -Method Put http://localhost:3000/api/courses/1 -ContentType "application/json" -Body '{"title":"Advanced Web Development","instructor":"Prof. Santos","units":3}'

# Delete a course
irm -Method Delete http://localhost:3000/api/courses/1
```