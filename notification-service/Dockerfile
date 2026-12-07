# syntax=docker/dockerfile:1

# ==========================================
# Stage 1: Generate proto & build NestJS app
# ==========================================
FROM node:20-alpine AS builder
WORKDIR /app

COPY notification-service/package.json notification-service/package-lock.json ./
RUN npm ci

COPY _shared/proto /_shared/proto
COPY notification-service/tsconfig.json notification-service/tsconfig.build.json notification-service/nest-cli.json ./
COPY notification-service/src ./src
RUN npm run build

# ==========================================
# Stage 2: Lightweight production runtime
# ==========================================
FROM node:20-alpine AS runner
RUN apk add --no-cache tzdata

WORKDIR /app
ENV NODE_ENV=production

COPY notification-service/package.json notification-service/package-lock.json ./
RUN npm ci --omit=dev && npm cache clean --force

COPY --from=builder --chown=node:node /app/dist ./dist
# Runtime gRPC server loads /_shared/proto/event/notification_event.proto
COPY --chown=node:node _shared/proto /_shared/proto
# Runtime NotificationSeeder reads /app/src/bootstrap/data/users.csv
COPY --chown=node:node notification-service/src/bootstrap/data ./src/bootstrap/data
USER node

EXPOSE 3002 9095

CMD ["node", "dist/main.js"]
