# JBAlive API — Endpoints (MVP)

Base URL: `/api`

| Method | Path              | Body                    | Notes                    |
|--------|-------------------|-------------------------|--------------------------|
| GET    | /health           | —                       | Service status           |
| GET    | /events           | —                       | List events              |
| POST   | /events           | { title, date }         | Create event             |
| GET    | /events/:id       | —                       | Get single event         |
| POST   | /auth/login       | { email }               | Mock login               |

> Replace in-memory storage with a DB in the next iteration.
