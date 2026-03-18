# Use Node.js base image
FROM node:18

# Install Python and Java
RUN apt-get update && apt-get install -y \
    python3 \
    default-jdk \
    && rm -rf /var/lib/apt/lists/*

# Set working directory
WORKDIR /app

# Copy and install dependencies
COPY package*.json ./
RUN npm install

# Copy source code
COPY . .

# Expose port
EXPOSE 4000

# Start the server
CMD ["node", "index.js"]