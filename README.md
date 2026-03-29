# SKILL-12 Full-Stack CRUD: React + Spring Boot

This repository contains a complete full-stack Student Management System with CRUD operations.

## Project Structure

- `backend/` - Spring Boot REST API
- `frontend/` - React app (Vite)

## Backend Features (Spring Boot)

Implemented endpoints:

- `POST /students` - Add student
- `GET /students` - Fetch all students
- `PUT /students/{id}` - Update student
- `DELETE /students/{id}` - Delete student

Technical implementation:

- `@RestController`, `@PostMapping`, `@GetMapping`, `@PutMapping`, `@DeleteMapping`
- Service layer + Repository layer
- Responses returned via `ResponseEntity`
- MySQL database integration via Spring Data JPA (auto schema via JPA)

## Frontend Features (React)

- `StudentList` component fetches and displays students in table format
- `AddStudent` component captures name, email, and course using `useState`
- Update flow prefills form with selected student data
- Delete and Update actions per student row
- UI updates immediately after add/update/delete

## Run Instructions

### 0. Configure MySQL (Workbench)

Create a local MySQL connection in Workbench and ensure the server is running.

The backend is configured to use:

- Database: `student_management` (created automatically if missing)
- Username: `root` (default)
- Password: `root` (default)

You can override credentials with environment variables:

```powershell
$env:DB_USERNAME="your_mysql_user"
$env:DB_PASSWORD="your_mysql_password"
```

### 1. Run Backend

```powershell
cd backend
mvn spring-boot:run
```

Backend runs at: `http://localhost:8080`

### 2. Run Frontend

```powershell
cd frontend
npm install
npm run dev
```

If PowerShell blocks npm scripts, use:

```powershell
npm.cmd install
npm.cmd run dev
```

Frontend runs at: `http://localhost:5173`

## Test API Quickly

- Get all: `GET http://localhost:8080/students`
- Add student: `POST http://localhost:8080/students`
- Update student: `PUT http://localhost:8080/students/{id}`
- Delete student: `DELETE http://localhost:8080/students/{id}`

## Notes

- Keep backend running on port `8080` and frontend on `5173`.
- The UI updates immediately after add, update, and delete operations without page reload.

## GitHub Push (Single Repository)

```powershell
git init
git add .
git commit -m "Add full-stack CRUD app (React + Spring Boot)"
git branch -M main
git remote add origin <YOUR_GITHUB_REPO_URL>
git push -u origin main
```
