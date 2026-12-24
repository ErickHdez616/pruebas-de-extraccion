FROM node:22-bookworm-slim AS build
WORKDIR /lab
COPY package.json package-lock.json tsconfig.json ./
RUN npm ci --include=dev --ignore-scripts --no-audit --no-fund
COPY src/ ./src/
RUN npm run build

FROM node:22-bookworm-slim
WORKDIR /lab
COPY --from=build /lab/dist/ ./dist/
COPY package.json ./
COPY data/ ./data/
USER node
ENTRYPOINT ["node","dist/cli.js"]
CMD ["--check","data/assistant.json"]
