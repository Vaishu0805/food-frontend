# ----------------------------
#  BUILD REACT APP (Vite)
# ----------------------------
FROM node:22 AS build
WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .
RUN npm run build    # creates /dist folder

# ----------------------------
#  SERVE WITH NGINX
# ----------------------------
FROM nginx:stable

COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 80
