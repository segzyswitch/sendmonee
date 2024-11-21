# Install dependencies
FROM node:18-alpine as build-stage
WORKDIR /usr/src/app
COPY package*.json ./
RUN npm install

# Copy source code separately
COPY . . 
RUN npm run generate

# Serve the app
FROM nginx:stable-alpine as production-stage
COPY --from=build-stage /usr/src/app/.output/public /usr/share/nginx/html
COPY default.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
