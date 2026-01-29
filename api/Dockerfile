FROM node:20-slim

# Install dependencies for running tests and Prisma
RUN apt-get update && apt-get install -y \
    git \
    openssl \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /app

# Copy package files and Prisma schema
COPY package*.json ./
COPY prisma ./prisma/

# Install all dependencies (including devDependencies for Prisma generate)
RUN npm ci

# Generate Prisma client
RUN npx prisma generate

# Install Jest globally for sandbox execution
RUN npm install -g jest @babel/core @babel/preset-env babel-jest

# Copy source
COPY . .

# Create non-root user for security
RUN useradd -m -s /bin/bash sandbox
RUN mkdir -p /tmp/leetcode-sandbox && chown sandbox:sandbox /tmp/leetcode-sandbox

EXPOSE 3001

# Run as non-root
USER sandbox

CMD ["node", "src/server.js"]
