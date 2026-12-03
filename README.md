# Matahum

Matahum is a full-stack classroom assessment application for teachers. It supports account authentication, class and student management, assessments, assessment files, answer records, scores, and feedback.

## Technology

- React 19, React Router 7, Vite 8, and Axios
- Java with Spring Boot 4 and Spring Security
- Spring Data JPA with Flyway migrations
- MySQL
- JWT authentication stored in an HTTP-only cookie

## Repository layout

- `frontend/` - React single-page application
- `backend/` - Spring Boot REST API
- `docs/` - architecture, requirements, and team documentation
- `dev.bat` - Windows development process helper

## Prerequisites

- Node.js and npm
- JDK 27
- Maven, or the Maven wrapper included in `backend/`
- MySQL or XAMPP MySQL

## Local configuration

Create `backend/.env`:

```properties
DB_URL=replace-with-database-url
DB_USERNAME=replace-with-db-user
DB_PASSWORD=replace-with-db-password
JWT_SECRET=replace-with-a-long-random-secret-at-least-32-characters
JWT_EXPIRATION_MS=replace-with-expiration-milliseconds
CORS_ALLOWED_ORIGINS=replace-with-allowed-origin
COOKIE_SECURE=replace-with-true-or-false
```

Use a secure random JWT secret outside local development. For a frontend built against another API origin, create `frontend/.env` with:

```properties
VITE_API_BASE_URL=replace-with-api-base-url
```

## Start locally

Create the database, then run the Windows helper from the repository root:

```sql
CREATE DATABASE dbmatahum;
```

```bat
dev.bat start
```

The frontend is served at `http://localhost:5173`, and the backend at `http://localhost:8080`.

Stop the development processes with:

```bat
dev.bat stop
```

To run the services separately:

```bat
cd backend
mvnw.cmd spring-boot:run
```

```bat
cd frontend
npm install
npm run dev
```

## Validation

```bat
cd frontend
npm run format:check
npm run lint
npm run build
```

```bat
cd backend
mvnw.cmd test
```

## Additional documentation

- [Architecture](docs/ARCHITECTURE.md)
- [Requirements](docs/REQUIREMENTS.md)
- [Team roles](docs/TEAM-ROLES.md)
- [Frontend guide](frontend/README.md)
- [Contributing](CONTRIBUTING.md)
