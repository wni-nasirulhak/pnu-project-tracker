# Single production image: builds the frontend, then runs the backend which
# serves both the API and the built frontend on one port (single origin).
# Used by docker-compose.prod.yml for VPS deploy / handover.

# ---- Stage 1: build the frontend ----
FROM node:20-alpine AS frontend
WORKDIR /fe
COPY frontend/package*.json ./
RUN npm ci
COPY frontend/ ./
RUN npm run build          # -> /fe/dist

# ---- Stage 2: backend runtime (serves API + built frontend) ----
FROM node:20-alpine AS app
WORKDIR /app
# Install all deps (prisma CLI is a devDependency and is needed for migrate/generate).
COPY backend/package*.json ./
RUN npm ci
COPY backend/ ./
RUN npx prisma generate
# Built frontend is served as static files from ./public (see backend/src/app.js).
COPY --from=frontend /fe/dist ./public

EXPOSE 4000
# Apply migrations, then start. Seed once after first boot: npm run db:seed
CMD ["sh", "-c", "npx prisma migrate deploy && node src/server.js"]
