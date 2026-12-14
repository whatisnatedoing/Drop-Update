# One file builds every service.
#   docker build --target api -t monova-api .
#   docker build --target site --build-arg APP=web -t monova-web .      (APP is web, admin or landing)
# The api image also runs the migrations and the payments worker (see deploy/compose.yml).
# syntax=docker/dockerfile:1

ARG NODE_IMAGE=node:22-bookworm-slim

# ---- the API --------------------------------------------------------------------------------
FROM ${NODE_IMAGE} AS api-build
WORKDIR /repo
COPY package.json package-lock.json ./
COPY apps/api/package.json apps/api/
COPY packages/types/package.json packages/types/
COPY packages/brand/package.json packages/brand/
RUN npm ci --ignore-scripts --workspace apps/api
COPY packages/types packages/types
COPY apps/api apps/api
RUN npm run build --workspace apps/api

FROM ${NODE_IMAGE} AS api
ENV NODE_ENV=production PORT=4000
WORKDIR /repo
COPY package.json package-lock.json ./
COPY apps/api/package.json apps/api/
COPY packages/types/package.json packages/types/
COPY packages/brand/package.json packages/brand/
RUN npm ci --omit=dev --ignore-scripts --workspace apps/api && npm cache clean --force
COPY --from=api-build /repo/apps/api/dist apps/api/dist
COPY apps/api/db apps/api/db
USER node
WORKDIR /repo/apps/api
EXPOSE 4000
HEALTHCHECK --interval=15s --timeout=4s --start-period=20s --retries=3 \
  CMD node -e "fetch('http://127.0.0.1:'+(process.env.PORT||4000)+'/health').then(r=>process.exit(r.ok?0:1),()=>process.exit(1))"
CMD ["node", "dist/main.js"]

# ---- the three Next.js sites ----------------------------------------------------------------
# Built once per site (--build-arg APP=...). Each becomes a small standalone server.
FROM ${NODE_IMAGE} AS site-build
ARG APP
RUN test -n "$APP" || (echo "Pass --build-arg APP=web, admin or landing" && exit 1)
WORKDIR /repo
COPY package.json package-lock.json ./
COPY apps/${APP}/package.json apps/${APP}/
COPY packages/brand/package.json packages/brand/
COPY packages/types/package.json packages/types/
RUN npm ci --ignore-scripts --workspace apps/${APP}
COPY packages/brand packages/brand
COPY packages/types packages/types
COPY apps/${APP} apps/${APP}
ENV NEXT_TELEMETRY_DISABLED=1
RUN npm run build --workspace apps/${APP}

FROM ${NODE_IMAGE} AS site
ARG APP
ENV NODE_ENV=production PORT=3000 HOSTNAME=0.0.0.0 NEXT_TELEMETRY_DISABLED=1 APP=${APP}
WORKDIR /repo
COPY --from=site-build /repo/apps/${APP}/.next/standalone ./
COPY --from=site-build /repo/apps/${APP}/.next/static apps/${APP}/.next/static
COPY --from=site-build /repo/apps/${APP}/public apps/${APP}/public
USER node
EXPOSE 3000
HEALTHCHECK --interval=15s --timeout=4s --start-period=20s --retries=3 \
  CMD node -e "fetch('http://127.0.0.1:3000/').then(r=>process.exit(r.status<500?0:1),()=>process.exit(1))"
CMD ["sh", "-c", "exec node apps/${APP}/server.js"]
