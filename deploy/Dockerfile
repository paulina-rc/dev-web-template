# Imagen para servir el sitio en un servidor propio (estándar PR.DEV, fase 7).
# No hace falta en GitHub Pages. Construir desde la raíz:
#   docker build -f deploy/Dockerfile --build-arg BASE_PATH=/ -t [nombre] .
#   docker run -p 8080:80 [nombre]

# Etapa 1: compilar con Node (la misma versión de .nvmrc).
FROM node:24-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
ARG BASE_PATH=/
ENV BASE_PATH=${BASE_PATH}
RUN npm run build

# Etapa 2: servir solo dist/ con Nginx (la imagen final no lleva Node ni el código fuente).
FROM nginx:1.27-alpine
COPY deploy/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
