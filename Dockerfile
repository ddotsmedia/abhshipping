## ── Stage 1: base ─────────────────────────────────────────────────────────────
FROM node:22.11-alpine AS base
RUN apk add --no-cache openssl
RUN corepack enable && corepack prepare pnpm@9.14.2 --activate
WORKDIR /app

## ── Stage 2: deps ─────────────────────────────────────────────────────────────
FROM base AS deps
COPY package.json pnpm-workspace.yaml pnpm-lock.yaml* ./
COPY apps/web/package.json ./apps/web/
COPY packages/ui/package.json ./packages/ui/
RUN pnpm install --frozen-lockfile

## ── Stage 3: builder ──────────────────────────────────────────────────────────
FROM base AS builder
COPY --from=deps /app/node_modules ./node_modules
COPY --from=deps /app/apps/web/node_modules ./apps/web/node_modules
COPY . .

# Generate Prisma client
RUN pnpm --filter=@abhshipping/web exec prisma generate

ENV NEXT_TELEMETRY_DISABLED=1
ENV SKIP_ENV_VALIDATION=1
# public site URL baked at build (sitemap/robots/OG). Change here when the domain changes.
ARG NEXT_PUBLIC_APP_URL=https://abh.best
ENV NEXT_PUBLIC_APP_URL=$NEXT_PUBLIC_APP_URL

RUN pnpm build --filter=@abhshipping/web

## ── Stage 4: runner ───────────────────────────────────────────────────────────
FROM node:22.11-alpine AS runner
RUN apk add --no-cache openssl
WORKDIR /app

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

COPY --from=builder /app/apps/web/public ./apps/web/public
COPY --from=builder --chown=nextjs:nodejs /app/apps/web/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/apps/web/.next/static ./apps/web/.next/static

USER nextjs

EXPOSE 3000
ENV PORT=3000
ENV HOSTNAME="0.0.0.0"

CMD ["node", "apps/web/server.js"]

## ── Stage 5: migrate (small image: prisma CLI + migrations only) ──────────────
FROM node:22.11-alpine AS migrate
RUN apk add --no-cache openssl && npm i -g prisma@6.1.0 && npm cache clean --force
WORKDIR /app
COPY apps/web/prisma ./prisma
CMD ["prisma", "migrate", "deploy", "--schema=./prisma/schema.prisma"]
