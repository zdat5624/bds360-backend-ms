# syntax=docker/dockerfile:1

# ==========================================
# Stage 1: Restore & publish .NET 10 service
# ==========================================
FROM mcr.microsoft.com/dotnet/sdk:10.0 AS builder
WORKDIR /src/statistic-service

COPY statistic-service/statistic-service.csproj ./
RUN dotnet restore statistic-service.csproj

COPY _shared/proto /src/_shared/proto
COPY statistic-service/ ./
RUN dotnet publish statistic-service.csproj -c Release -o /app/publish --no-restore

# ==========================================
# Stage 2: Lightweight ASP.NET Core runtime
# ==========================================
FROM mcr.microsoft.com/dotnet/aspnet:10.0 AS runner
WORKDIR /app

ENV ASPNETCORE_URLS=http://+:5001
ENV ASPNETCORE_ENVIRONMENT=Production

COPY --from=builder /app/publish ./
USER $APP_UID

EXPOSE 5001

ENTRYPOINT ["dotnet", "statistic-service.dll"]
