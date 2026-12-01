
# Stage 1: Install production dependencies
FROM node:24-alpine AS production-deps

WORKDIR /app

COPY package*.json ./

RUN npm ci --omit=dev --ignore-scripts


# Stage 2: Prepare a minimal Node.js runtime
FROM alpine:3.24 AS runtime

# Install required Node.js runtime libraries and update Alpine
RUN apk upgrade --no-cache \
    && apk add --no-cache libstdc++ libgcc \
    && addgroup -g 1000 node \
    && adduser -u 1000 -G node -s /bin/sh -D node

WORKDIR /app

ENV NODE_ENV=production

# Copy only the Node.js executable
COPY --from=production-deps /usr/local/bin/node /usr/local/bin/node

# Copy production dependencies
COPY --from=production-deps --chown=node:node /app/node_modules ./node_modules

# Copy application source
COPY --chown=node:node src/ ./src/

# Run as non-root user
USER node

EXPOSE 3000

CMD ["node", "src/server.js"]
