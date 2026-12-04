# syntax=docker/dockerfile:1
# DAFA backend image (spec docs-hub/specs/dockerization.md, ADR-0014).
# Targets: dev (hot reload, source mounted by compose) and prod (compiled, production deps, non-root).
# Debian slim (not Alpine) because bcrypt is a native module.

ARG NODE_VERSION=26

FROM node:${NODE_VERSION}-bookworm-slim AS base
WORKDIR /app

# All dependencies (dev included) for development and for compiling.
FROM base AS deps
COPY package.json package-lock.json ./
RUN npm ci

# Development: compose mounts ./src over /app/src and runs `npm run dev` (tsx watch).
FROM deps AS dev
ENV NODE_ENV=development
COPY . .
EXPOSE 5000
CMD ["npm", "run", "dev"]

# Compile TypeScript to dist/ (tests are excluded by tsconfig.json).
FROM deps AS build
COPY . .
RUN npm run build

# Production dependencies only.
FROM base AS prod-deps
COPY package.json package-lock.json ./
RUN npm ci --omit=dev && npm cache clean --force

# Production runtime: compiled code + production deps, non-root user, health check on /api/health.
FROM base AS prod
ENV NODE_ENV=production
COPY --from=prod-deps --chown=node:node /app/node_modules ./node_modules
COPY --from=build --chown=node:node /app/dist ./dist
COPY --chown=node:node package.json ./
USER node
EXPOSE 5000
HEALTHCHECK --interval=30s --timeout=5s --start-period=20s --retries=3 \
  CMD node -e "fetch('http://127.0.0.1:' + process.env.PORT + '/api/health').then((r) => process.exit(r.ok ? 0 : 1)).catch(() => process.exit(1))"
CMD ["node", "dist/server.js"]
