# Build React with Node
FROM node:20-slim AS react-build
WORKDIR /src/ClientApp
COPY ClientApp/package*.json ./
RUN npm ci
COPY ClientApp/ .
RUN npm run build

# Build .NET application
FROM mcr.microsoft.com/dotnet/sdk:8.0 AS dotnet-build
WORKDIR /app

COPY DnrCore.csproj ./
RUN dotnet restore DnrCore.csproj

COPY . ./

# Inject the compiled React build directly into the build workspace
COPY --from=react-build /src/wwwroot/ClientApp ./wwwroot/ClientApp

RUN dotnet publish DnrCore.csproj -c Release -o /app/publish /p:UseSharedCompilation=false

# Runtime image
FROM mcr.microsoft.com/dotnet/aspnet:8.0 AS runtime
WORKDIR /app

# Add this line to change the internal listening port
ENV ASPNETCORE_URLS=http://+:8080

COPY --from=dotnet-build /app/publish .

EXPOSE 8080
ENTRYPOINT ["dotnet","DnrCore.dll"]