FROM node:20-alpine

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy source
COPY . .

# Build TypeScript
RUN npm run build

# Verify build output (debug safety)
RUN ls -la dist

EXPOSE 4000

CMD ["node", "dist/server.js"]
