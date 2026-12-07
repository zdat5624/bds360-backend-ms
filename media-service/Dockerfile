# syntax=docker/dockerfile:1

# ==========================================
# Stage 1: Install deps & build NestJS app
# ==========================================
FROM node:20-alpine AS builder
WORKDIR /app

COPY media-service/package.json media-service/package-lock.json ./
RUN npm ci

COPY media-service/tsconfig.json media-service/tsconfig.build.json media-service/nest-cli.json ./
COPY media-service/src ./src
RUN npm run build

# ==========================================
# Stage 2: Lightweight production runtime
# ==========================================
FROM node:20-alpine AS runner
RUN apk add --no-cache tzdata

WORKDIR /app
ENV NODE_ENV=production

COPY media-service/package.json media-service/package-lock.json ./
RUN npm ci --omit=dev && npm cache clean --force

COPY --from=builder --chown=node:node /app/dist ./dist
USER node

EXPOSE 3001

CMD ["node", "dist/main.js"]
