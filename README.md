# Backend-Development
Build the entire backend for their flagship product, TaskMaster. This API will be the engine that powers the entire application, handling user accounts, project management, and individual tasks.
# Project Management API

A beginner-friendly Express 5 and MongoDB API. Users own projects, and projects contain tasks. Passwords are hashed with bcrypt and protected endpoints require a JWT.

## Setup

1. Install Node.js 22+ and start a local MongoDB server (or use Atlas).
2. Run `npm install`.
3. Copy `.env.example` to `.env` if needed. Set MONGO_URI and PORT. Generate a new JWT secret with `node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"`.
4. Run `npm start` (or `npm run dev`).

## API

Base URL: http://localhost:3000

| Method | Path | Body fields |
| --- | --- | --- |
| POST | /api/users/register | username, email, password |
| POST | /api/users/login | email, password |
| POST | /api/projects | name, description |
| GET | /api/projects | none |
| GET | /api/projects/:id | none |
| PUT | /api/projects/:id | name, description |
| DELETE | /api/projects/:id | none |
| POST | /api/projects/:projectId/tasks | title, description, status |
| GET | /api/projects/:projectId/tasks | none |
| PUT | /api/tasks/:taskId | title, description, status |
| DELETE | /api/tasks/:taskId | none |

All project and task requests require `Authorization: Bearer YOUR_TOKEN`. JSON requests require `Content-Type: application/json`. PUT accepts partial updates for this assignment. Task status is To Do, In Progress, or Done.

## Manual testing with Postman

1. Register with `{"username":"alex","email":"alex@example.com","password":"ExamplePass123!"}`. Expect 201; no password returned.
2. Login with email and password. Expect 200 and token. Incorrect password: 401.
3. Create a project with `{"name":"Website","description":"Build a website"}`. Save its `_id`.
4. List projects and get the project by ID. Update its name using PUT.
5. Create a task under that project with `{"title":"Build login","status":"To Do"}`. Save its `_id`.
6. List tasks. Update task status to Done using PUT. Invalid status should return 400.
7. Register and log in as another user. Try reading, updating and deleting the first user's project and tasks, and creating a task under their project. Expect 404 for all; the second user's project list should not include the first user's project.
8. Try a protected endpoint without a token: expect 401. Try a malformed ID: expect 400.
9. Switch back to the first user's token. Delete a task, then delete the project. Expect 204. Verify remaining child tasks are removed in MongoDB.
10. Try registering the same email twice: expect 409.

## Design decisions and limitations

Ownership middleware returns 404 for missing or inaccessible resources to avoid exposing their existence. Ownership fields are never accepted from client input. Project deletion removes child tasks using two database operations; this is not atomic. Production deployments should add transactions and concurrency safeguards, rate limiting, HTTPS, monitoring, and integration tests. This is an educational API, not a production-ready service.
