# Stage 1: Build
FROM node:22-slim AS builder

WORKDIR /app

# Install dependencies
COPY package*.json ./
RUN npm install

# Copy source and build
COPY . .
RUN npm run build

# Stage 2: Production
FROM node:22-slim

WORKDIR /app

# Set production environment
ENV NODE_ENV=production
ENV PORT=3000

# Create non-root user
RUN groupadd -r nodejs && useradd -r -g nodejs nodejs

# Install production dependencies only
COPY package*.json ./
RUN npm install --omit=dev

# Copy build artifacts and server code
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/server.ts ./
COPY --from=builder /app/src/lib/env.ts ./src/lib/
COPY --from=builder /app/src/lib/shutdown.ts ./src/lib/

# Fix permissions
RUN chown -R nodejs:nodejs /app

USER nodejs

EXPOSE 3000

# Use tsx to run the server directly (Node 22 strips types)
CMD ["npx", "tsx", "server.ts"]
