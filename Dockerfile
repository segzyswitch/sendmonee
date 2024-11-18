# Build stage
FROM node:18-alpine as build-stage

# Set working directory
WORKDIR /usr/src/app

# Copy package.json and lock files for dependency installation
COPY package*.json ./

# Install necessary tools and dependencies
RUN apk update && apk add --no-cache git

# Install project dependencies
RUN npm install --only=production

# Copy the rest of the project files
COPY . .

# Generate the static files with cache-busting enabled
RUN npm run generate

# Production stage
FROM nginx:stable-alpine as production-stage

# Remove default NGINX configuration and replace with custom configuration
RUN rm /etc/nginx/conf.d/default.conf
COPY default.conf /etc/nginx/conf.d/default.conf

# Copy generated static files from the build stage
COPY --from=build-stage /usr/src/app/.output/public /usr/share/nginx/html

# Set up file permissions for security
RUN chown -R nginx:nginx /usr/share/nginx/html

# Ensure the latest updates are served by disabling cache for critical assets
RUN echo -e "add_header Cache-Control 'no-cache, no-store, must-revalidate';\n\
add_header Pragma 'no-cache';\nadd_header Expires 0;" >> /etc/nginx/conf.d/default.conf

# Expose port 80 for the application
EXPOSE 80

# Start NGINX
CMD ["nginx", "-g", "daemon off;"]
