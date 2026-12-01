# Kuber Technologies website: build once, then two small images.
#   website     nginx serving the static site (default target)
#   domain-api  Node server for the domain search (/api/domain-check)
# docker-compose.yml builds both.

# ---- Build ----
FROM node:22-alpine AS build
WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund

COPY . .
# Public URL of the domain search API, baked into the site (empty = same-origin /api)
ARG VITE_DOMAIN_API_URL=""
ENV VITE_DOMAIN_API_URL=$VITE_DOMAIN_API_URL
RUN npm run build && npm run build:api

# ---- Domain search API ----
FROM node:22-alpine AS domain-api
WORKDIR /app
ENV NODE_ENV=production PORT=3000

# One bundled file with no dependencies
COPY --from=build /app/dist-server/domain-api.js ./domain-api.js

USER node
EXPOSE 3000

HEALTHCHECK --interval=30s --timeout=5s --start-period=5s --retries=3 \
  CMD wget -q --spider http://127.0.0.1:3000/healthz || exit 1

CMD ["node", "domain-api.js"]

# ---- Website (last, so it stays the default target) ----
# Non-root nginx: Kuber runs containers with all capabilities dropped, so stock nginx can't start.
FROM nginxinc/nginx-unprivileged:1.27-alpine AS website

COPY deploy/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 8080

HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
  CMD wget -q --spider http://127.0.0.1:8080/healthz || exit 1
