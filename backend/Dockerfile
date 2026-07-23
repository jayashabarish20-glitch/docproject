# Base Image
FROM node:22

# Create Working Directory
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install Dependencies
RUN npm install

# Copy Project Files
COPY . .

# Expose Port
EXPOSE 5000

# Start Application
CMD ["node", "server.js"]