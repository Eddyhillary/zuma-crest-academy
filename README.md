# Zuma Crest Academy (Maitama, Abuja) — Full-Stack School Portal (TECH4YOUTH Capstone)

A full-stack School Management & Academic Results Portal built with **React 19**, **React Router**, **Node.js**, **Express.js**, **MySQL (mysql2 parameterized SQL)**, **JWT**, and **bcrypt**.

---

## 1. Practical Problem & Solution

Schools frequently manage student admissions, teacher assignments, class rosters, and examination scores across disconnected spreadsheets and paper records. This can cause grade-calculation errors, slow transcript generation, and poor visibility for teachers and students.

**Zuma Crest Academy Portal**, located in Maitama, Abuja, Nigeria, solves this problem by centralizing academic operations into a role-based web application.

The portal provides three main user roles:

- **Administrators:** Manage students, teachers, classes, subjects, class enrollments (with capacity enforcement), and school-wide analytics.
- **Teachers:** View assigned classes and subjects, search enrolled students, and record or update Continuous Assessment (0–40) and Examination (0–60) scores with server-side grade calculation.
- **Students:** View their enrolled class, subject teachers, personal examination results, and printable term report cards.

---

## 2. Technology Stack

| Layer | Technology | Role |
|---|---|---|
| **Frontend** | React 19, React Router, Axios, HTML5, CSS3, Lucide Icons | Responsive single-page application with role-based navigation and state handling |
| **Backend** | Node.js, Express.js | REST API, middleware, validation and server-side operations |
| **Database** | MySQL + mysql2 | Relational database with direct parameterized SQL queries (no ORM) |
| **Security** | bcrypt, jsonwebtoken, dotenv, cors | Password hashing, JWT authentication and role-based access control |
| **Testing** | Node built-in node:test, Postman Collection | Automated API tests and endpoint verification |

---

## 3. Relational Database Design

**Database name:** `zuma_crest_academy_db`

Database structure will be defined in:

- `Backend/database/schema.sql`
- `Backend/database/seed.sql`

The database will contain the following tables:

### 1. Users
Stores authentication accounts.

Fields:
- id
- username
- email
- password_hash
- role
- full_name
- is_active

### 2. Teachers
Stores teacher information and is linked one-to-one with Users.

Fields:
- employee_code
- department
- qualification
- phone
- hire_date

### 3. Students
Stores student information and is linked one-to-one with Users.

Fields:
- admission_number
- date_of_birth
- gender
- guardian_name
- status

### 4. Classes
Stores classroom information.

Fields:
- name
- code
- grade_level
- academic_year
- capacity
- class_teacher_id

### 5. Subjects
Stores the subjects offered in different classes.

Fields:
- code
- name
- credit_hours
- class_id
- teacher_id

### 6. Enrollments
Connects students to classes using a many-to-many relationship.

Fields:
- student_id
- class_id
- academic_year

A unique constraint will prevent duplicate enrollment of the same student in the same class for the same academic year.

### 7. Results
Stores students' examination results.

Fields:
- student_id
- subject_id
- ca_score
- exam_score
- total_score
- grade
- term
- remarks

The system will calculate total scores and grades on the server side.

---

## 4. Local Setup & Running

### Prerequisites

- Node.js (v20 or later recommended)
- MySQL Server 8.0 or MariaDB
- Visual Studio Code
- Postman

### Step 1: Configure and Initialize the Backend

Open your terminal:

```powershell
cd Backend
npm install
```

Create and configure `Backend/.env` with your MySQL credentials:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=zuma_crest_academy_db
JWT_SECRET=your_secret_key
```

Initialize the database and start the backend:

```powershell
npm run db:init
npm run dev
```

The API will run at:

`http://localhost:5000`

Health check:

`GET http://localhost:5000/api/health`

### Step 2: Run the Frontend

Open another terminal:

```powershell
cd Frontend
npm install
npm run dev
```

Open the application in your browser:

`http://localhost:5173`

### Demo Accounts

The following are proposed demonstration accounts for the seed database.

| Role | Email | Capabilities |
|---|---|---|
| **Admin** | admin@zumacrest.edu.ng | Full management of students, teachers, classes, subjects, enrollments, results and analytics |
| **Teacher** | teacher@zumacrest.edu.ng | View assigned students and subjects, record and update examination scores |
| **Student** | student@zumacrest.edu.ng | View enrolled class, examination scores and printable report card |

**Demo password:** `Password123!`

These accounts must be created in `seed.sql` before they can be used to log in.

---

## 5. REST API Endpoints

The backend will expose the following REST API routes.

| Resource | Endpoints |
|---|---|
| **Authentication** | `POST /api/auth/register`, `POST /api/auth/login`, `GET /api/auth/me`, `PATCH /api/auth/profile` |
| **Dashboard** | `GET /api/dashboard/summary` |
| **Students** | `GET /api/students`, `GET /api/students/:id`, `POST /api/students`, `PUT /api/students/:id`, `PATCH /api/students/:id/status`, `DELETE /api/students/:id` |
| **Teachers** | `GET /api/teachers`, `GET /api/teachers/:id`, `POST /api/teachers`, `PUT /api/teachers/:id`, `DELETE /api/teachers/:id` |
| **Classes** | `GET /api/classes`, `GET /api/classes/:id`, `POST /api/classes`, `PUT /api/classes/:id`, `DELETE /api/classes/:id` |
| **Subjects** | `GET /api/subjects`, `GET /api/subjects/:id`, `POST /api/subjects`, `PUT /api/subjects/:id`, `DELETE /api/subjects/:id` |
| **Enrollments** | `GET /api/enrollments`, `POST /api/enrollments`, `PATCH /api/enrollments/:id`, `DELETE /api/enrollments/:id` |
| **Results** | `GET /api/results`, `GET /api/results/report-card/:studentId`, `POST /api/results`, `PUT /api/results/:id`, `PATCH /api/results/:id`, `DELETE /api/results/:id` |

### API Testing

The Postman collection will be stored at:

`Backend/postman/Zuma_Crest_Academy_API.postman_collection.json`

It will contain requests for testing all API endpoints.

The Admin Login request should automatically save the JWT token for subsequent authenticated requests.

---

## 6. Automated Tests & Build Verification

### Backend Tests

Using Node.js built-in testing:

```powershell
cd Backend
npm test
```

Tests will cover API functionality, input validation, authentication and authorization.

### Frontend Production Build

```powershell
cd Frontend
npm run build
```

This checks whether the React application can be successfully prepared for production.

---

## 7. Git & Deployment Guide

### 1. Git and GitHub

Initialize Git:

```powershell
git init
git add .
git commit -m "feat: build Zuma Crest Academy school portal"
```

Connect your GitHub repository:

```powershell
git remote add origin <repo-url>
git push -u origin main
```

Ensure `.env` and `node_modules` are excluded through `.gitignore`.

### 2. Database Hosting

Create a managed MySQL database using a suitable hosting provider.

Configure the database credentials and run:

- `Backend/database/schema.sql`
- `Backend/database/seed.sql`

Alternatively, use:

```powershell
npm run db:init
```

### 3. Backend Deployment

Deploy the `Backend/` directory using a hosting provider such as Render or Railway.

Configure these environment variables:

- DB_HOST
- DB_PORT
- DB_USER
- DB_PASSWORD
- DB_NAME
- JWT_SECRET
- CORS_ORIGIN

Use:

```powershell
npm start
```

### 4.