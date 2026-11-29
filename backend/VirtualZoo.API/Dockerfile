FROM mcr.microsoft.com/dotnet/sdk:10.0 AS build
WORKDIR /src

COPY VirtualZoo.API.csproj .
RUN dotnet restore VirtualZoo.API.csproj

COPY . .
RUN dotnet publish VirtualZoo.API.csproj -c Release -o /app/publish

FROM mcr.microsoft.com/dotnet/aspnet:10.0
WORKDIR /app

COPY --from=build /app/publish .

ENV ASPNETCORE_ENVIRONMENT=Production

EXPOSE 10000

CMD ["sh", "-c", "dotnet VirtualZoo.API.dll --urls http://0.0.0.0:${PORT:-10000}"]
