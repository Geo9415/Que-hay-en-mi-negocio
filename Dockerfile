FROM node:22-alpine AS deps
WORKDIR /app
COPY package.json package-lock.json* ./
RUN npm install --no-audit --no-fund

FROM node:22-alpine AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npx prisma generate && npm run build

FROM node:22-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
COPY --from=builder /app ./
RUN mkdir -p uploads
EXPOSE 3000
# MVP: `db push` crea/actualiza tablas al arrancar (sin migrations aún).
# En Fase 4/5 se sustituye por `prisma migrate deploy`.
CMD ["sh", "-c", "npx prisma db push && npm run start"]
