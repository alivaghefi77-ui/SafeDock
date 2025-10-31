FROM node:18-alpine

# Set working directory
WORKDIR /usr/src/app

# Install dependencies first (better layer caching)
COPY package.json ./
RUN npm ci --no-audit --no-fund

# Copy source
COPY . .

# Environment
ENV NODE_ENV=production
ENV PORT=8080

# Expose port
EXPOSE 8080

# Use non-root user for security
USER node

# Start the application
CMD ["node", "src/index.js"]

