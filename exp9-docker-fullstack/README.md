# Experiment 9 — Dockerized Full-Stack App

A production-ready full-stack application running inside **Docker containers** orchestrated with **Docker Compose**.

```
┌─────────────────────────────────────────────────────┐
│                   Docker Network: exp9-net           │
│                                                      │
│  ┌──────────────┐    ┌──────────────┐   ┌─────────┐ │
│  │   Frontend   │───▶│   Backend    │──▶│  MySQL  │ │
│  │ React+Nginx  │    │ Spring Boot  │   │  8.0    │ │
│  │   :80        │    │   :8080      │   │  :3306  │ │
│  └──────────────┘    └──────────────┘   └─────────┘ │
└─────────────────────────────────────────────────────┘
```

---

## Project Structure

```
exp9-docker-fullstack/
├── docker-compose.yml          ← Orchestrates all 3 services
├── .env                        ← Environment variables
├── .gitignore
├── README.md
│
├── backend/                    ← Spring Boot (Java 17)
│   ├── Dockerfile              ← Multi-stage: Maven build → JRE run
│   ├── pom.xml
│   └── src/main/
│       ├── java/com/example/exp9/
│       │   ├── Exp9Application.java
│       │   ├── config/
│       │   │   ├── CorsConfig.java
│       │   │   └── DataSeeder.java
│       │   ├── controller/ProductController.java
│       │   ├── model/Product.java
│       │   ├── repository/ProductRepository.java
│       │   └── service/ProductService.java
│       └── resources/application.properties
│
├── frontend/                   ← React 18 + Vite
│   ├── Dockerfile              ← Multi-stage: npm build → Nginx serve
│   ├── nginx.conf              ← Proxies /api → backend container
│   ├── package.json
│   ├── vite.config.js
│   └── src/
│       ├── App.jsx
│       ├── index.css
│       ├── main.jsx
│       ├── components/
│       │   ├── ProductCard.jsx
│       │   └── ProductForm.jsx
│       └── services/api.js
│
└── db/
    └── init.sql                ← MySQL init script
```

---

## Prerequisites

- **Docker** 24+ → https://docs.docker.com/get-docker/
- **Docker Compose** v2+ (bundled with Docker Desktop)

Verify:
```bash
docker --version
docker compose version
```

---

## 🚀 Run with Docker Compose

```bash
# 1. Clone / extract the project
cd exp9-docker-fullstack

# 2. Build images and start all containers
docker-compose up --build

# Run in background (detached)
docker-compose up --build -d
```

### Access the App

| Service  | URL                          |
|----------|------------------------------|
| **Frontend** (React) | http://localhost:80  |
| **Backend** (API)    | http://localhost:8080/api/products |
| **H2 Console** (local only) | http://localhost:8080/h2-console |
| **MySQL**            | localhost:3306 (exp9db) |

---

## Stop / Clean Up

```bash
# Stop containers
docker-compose down

# Stop and remove volumes (wipes DB data)
docker-compose down -v

# Remove all images too
docker-compose down -v --rmi all
```

---

## REST API Reference

Base URL: `http://localhost:8080/api`

| Method | Endpoint           | Description        |
|--------|--------------------|--------------------|
| GET    | `/products`        | Get all products   |
| GET    | `/products/{id}`   | Get product by ID  |
| POST   | `/products`        | Create product     |
| PUT    | `/products/{id}`   | Update product     |
| DELETE | `/products/{id}`   | Delete product     |
| GET    | `/products/health` | Health check       |

### Example Request

```bash
# Create a product
curl -X POST http://localhost:8080/api/products \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Wireless Mouse",
    "description": "Ergonomic, 3-year battery",
    "price": 39.99,
    "stock": 50,
    "category": "Peripherals"
  }'

# Get all products
curl http://localhost:8080/api/products
```

---

## How It Works

### Docker Architecture

```
Browser → localhost:80
            │
         [Nginx container]
            │  static files (React build)
            │
            ├── /api/* → proxy_pass → backend:8080
                              │
                        [Spring Boot container]
                              │
                        [MySQL container]
                        (mysql_data volume)
```

### Key Docker Concepts Used

| Concept | Where |
|---------|-------|
| **Multi-stage builds** | Both Dockerfiles — build stage + run stage |
| **Health checks** | MySQL service — backend waits for DB to be ready |
| **Named volumes** | `mysql_data` — persists DB between restarts |
| **Custom network** | `exp9-net` — containers communicate by service name |
| **Environment variables** | `.env` file → `docker-compose.yml` → containers |
| **Nginx reverse proxy** | `/api/*` proxied to `backend:8080` |

---

## Local Development (without Docker)

### Backend
```bash
cd backend
mvn spring-boot:run
# Uses H2 in-memory by default (no MySQL needed)
```

### Frontend
```bash
cd frontend
npm install
npm run dev
# Runs on http://localhost:3000
# Vite proxies /api → localhost:8080
```

---

## Troubleshooting

**Backend fails to connect to MySQL:**
```bash
# Check MySQL health
docker-compose ps
docker-compose logs db

# Restart backend after DB is healthy
docker-compose restart backend
```

**Port already in use:**
```bash
# Change port in docker-compose.yml
# e.g. "8081:8080" instead of "8080:8080"
```

**Rebuild after code changes:**
```bash
docker-compose up --build
```

---

## Author

**Experiment 9** — Docker Containerization Lab
