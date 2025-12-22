
FROM node:18-alpine AS build

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .
RUN npm run build

# ---------- Run Stage ----------
FROM nginx:alpine

COPY --from=build /app/dist/angular-15-crud /usr/share/nginx/html


