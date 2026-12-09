# ---------- 1. deps: ставим зависимости (слой кешируется, пока не меняется package-lock.json)
FROM node:22-alpine AS deps
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci

# ---------- 2. dev: контейнер для разработки (docker compose up)
FROM deps AS dev
COPY . .
EXPOSE 5173
CMD ["npm", "run", "dev"]

# ---------- 3. build: собираем production-версию
FROM deps AS build
# VITE_-переменные вшиваются в JS во время сборки, поэтому передаём их как ARG
ARG VITE_API_URL=https://studapi.teachmeskills.by
ENV VITE_API_URL=$VITE_API_URL
COPY . .
RUN npm run build

# ---------- 4. prod: только статика + nginx, без Node и node_modules
FROM nginx:1.29-alpine AS prod
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
