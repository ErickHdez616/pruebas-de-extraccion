FROM node:22-bookworm-slim AS build
WORKDIR /orders
COPY package.json package-lock.json tsconfig.json ./
RUN npm ci --include=dev --ignore-scripts --no-audit --no-fund
COPY src/ ./src/
RUN npm run build

FROM node:22-bookworm-slim
WORKDIR /orders
COPY --from=build /orders/dist/ ./dist/
COPY package.json ./
COPY data/ ./data/
USER node
ENTRYPOINT ["node","dist/cli.js"]
CMD ["--check","data/assistant.json"]
