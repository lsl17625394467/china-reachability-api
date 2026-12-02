FROM node:22-slim
WORKDIR /app
COPY index.cjs package.json README.md LICENSE ./
ENV NODE_ENV=production
ENTRYPOINT ["node", "index.cjs"]
