# ===============================
# Stage 1 - Build the React App
# ===============================
FROM node:20-alpine AS build

# Create working directory
WORKDIR /app

# Copy package files first
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy the remaining project files
COPY . .

# Build the application
RUN npm run build

# ===============================
# Stage 2 - Serve with Nginx
# ===============================
FROM nginx:alpine

# Copy the build output
COPY --from=build /app/dist /usr/share/nginx/html

# Expose port 80
EXPOSE 80

# Start Nginx
CMD ["nginx", "-g", "daemon off;"]
CMD ["nginx", "-g", "daemon off;"]