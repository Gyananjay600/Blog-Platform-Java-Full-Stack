# Blog Platform

A full-stack blog application with a Spring Boot backend and a clean static frontend for posting, reading, and commenting on articles.

## Tech Stack

- Backend: Spring Boot, Spring Security, Spring Data JPA, JWT
- Database: H2 by default for local development, MySQL supported via environment variables
- Frontend: HTML, CSS, and vanilla JavaScript

## Features

- User registration and login with JWT authentication
- Create, edit, and delete posts
- View posts and add comments
- Responsive UI with search and reusable shared layout

## Run Locally

### Backend

```bash
cd backend
mvn spring-boot:run
```

The backend runs on `http://localhost:5000`.

### Frontend

Open the files in the `frontend/` folder in a browser, or serve them with a static server if you prefer.

## API Notes

- API base URL: `http://localhost:5000/api`
- Authentication uses JWT stored in browser local storage
- Local database defaults to H2, while MySQL can be enabled with `DB_URL`, `DB_USERNAME`, and `DB_PASSWORD`

## Project Structure

- `backend/` - Spring Boot REST API
- `frontend/` - Static pages, styles, and client-side logic

## License

No license has been specified yet.
