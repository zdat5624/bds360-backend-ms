# syntax=docker/dockerfile:1

# ==========================================
# Stage 1: Build Spring Boot executable JAR
# ==========================================
FROM eclipse-temurin:21-jdk-jammy AS builder
WORKDIR /app

# Copy Gradle wrapper, build scripts & shared proto definitions
COPY identity-service/gradlew ./
COPY identity-service/gradle ./gradle
COPY identity-service/build.gradle identity-service/settings.gradle ./
COPY _shared/proto /_shared/proto

# Fix Windows CRLF line endings & ensure executable permission
RUN sed -i 's/\r$//' gradlew && chmod +x gradlew

# Pre-download dependencies
RUN ./gradlew dependencies --no-daemon

# Copy source code and build fat JAR (includes protobuf generation)
COPY identity-service/src ./src
RUN ./gradlew bootJar --no-daemon \
    && find build/libs -maxdepth 1 -name '*.jar' ! -name '*-plain.jar' -exec cp {} /app/app.jar \; \
    && test -f /app/app.jar

# ==========================================
# Stage 2: Lightweight JRE runtime
# ==========================================
FROM eclipse-temurin:21-jre-jammy AS runner
WORKDIR /app

RUN addgroup --system appgroup && adduser --system --ingroup appgroup appuser
COPY --from=builder --chown=appuser:appgroup /app/app.jar ./app.jar
USER appuser

EXPOSE 8081 9091

ENTRYPOINT ["java", "-XX:+UseContainerSupport", "-XX:MaxRAMPercentage=75.0", "-jar", "app.jar"]
