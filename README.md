# DevDeploy Notes (Week 1)

A minimal Node.js/Express notes web application with an in-memory notes list, health check endpoint, static frontend, and Docker configuration for the SkillMe DevOps internship Week 1 task.

## Project Structure

```text
.
├── public/
│   └── index.html
├── server.js
├── package.json
├── package-lock.json
├── .gitignore
├── .dockerignore
├── Dockerfile
└── README.md
```

## Endpoints

- `GET /` — Serves the static frontend (`public/index.html`) via Express static middleware (or welcome response depending on route configuration).
- `GET /notes` — Returns the in-memory notes array as JSON.
- `GET /health` — Returns `{"status": "ok"}`.

## Run Locally (Without Docker)

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the server (listening on `0.0.0.0:8000`):
   ```bash
   node server.js
   ```
3. Open in your browser:
   - `http://localhost:8000/`
   - `http://localhost:8000/notes`
   - `http://localhost:8000/health`

## Build and Run with Docker

1. Build the image:
   ```bash
   docker build -t devdeploy .
   ```
2. Run the container with port mapping:
   ```bash
   docker run -p 8000:8000 devdeploy
   ```
3. Verify endpoints in your browser or terminal:
   - `http://localhost:8000/`
   - `http://localhost:8000/notes`
   - `http://localhost:8000/health`
4. View container logs (in another terminal, or using `-d` on `docker run` with `<container_id>`):
   ```bash
   docker logs <container_id_or_name>
   ```

## Notes on Persistence

Notes are stored in memory only, so any changes made at runtime reset when the container stops or restarts.