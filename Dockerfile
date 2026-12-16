# Etap 1: Budowanie zaleznosci natywnych (better-sqlite3)
FROM node:22-slim AS builder

WORKDIR /app

RUN apt-get update && apt-get install -y python3 make g++ && rm -rf /var/lib/apt/lists/*

COPY package*.json ./
RUN npm ci --omit=dev

# Etap 2: Czysty obraz uruchomieniowy
FROM node:22-slim

WORKDIR /app

COPY --from=builder /app/node_modules ./node_modules
COPY . .

EXPOSE 3000

# Inicjalizacja bazy danych (jesli pusta) i uruchomienie serwera
CMD ["sh", "-c", "node database/init.js && node server.js"]
