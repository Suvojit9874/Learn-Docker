# Docker Compose Guide

## What is Docker Compose?

Docker Compose is a **tool** for defining and running multi-container Docker applications. With Compose, you use a **YAML file** to configure your application's services. Then, with a single command, you create and start all the services defined in that file.

## Why Do We Need Docker Compose?

- Simplifies multi-container application deployment
- Allows defining all services (e.g., backend, frontend, database) in one file
- Makes project setup consistent and version-controlled
- Reduces manual steps and errors
- Ideal for local development, testing, and CI/CD pipelines

## When to Use Docker Compose

- When your application has **multiple services** (e.g., web + DB + cache)
- When you want to **automate** container startup and linking
- For **development and testing** environments
- To simulate **production environments** locally

## How to Use Docker Compose

1. Create a `docker-compose.yml` file in your project directory.
2. Define the services, images, volumes, ports, and environment variables.
3. Run the following commands:
   ```bash
   docker-compose up        # start all services
   docker-compose up -d     # start in detached mode
   docker-compose down      # stop and remove containers
   ```

## Example of docker compose file

```yaml
version: "3.9"

services:
  frontend:
    build: ./frontend
    ports:
      - "3000:3000"
    depends_on:
      - backend

  backend:
    build: ./backend
    ports:
      - "5000:5000"
    environment:
      - DB_HOST=db
      - DB_PORT=5432
      - DB_USER=postgres
      - DB_PASS=example
    depends_on:
      - db

  db:
    image: postgres:15
    restart: always
    environment:
      POSTGRES_USER: postgres
      POSTGRES_PASSWORD: example
      POSTGRES_DB: myapp
    volumes:
      - db_data:/var/lib/postgresql/data

volumes:
  db_data:
