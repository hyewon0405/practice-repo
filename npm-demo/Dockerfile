FROM node:22-alpine

LABEL org.opencontainers.image.source="https://github.com/hyewon0405/practice-repo"

WORKDIR /app

COPY package*.json ./

RUN npm ci --omit=dev

COPY index.js ./

USER node

CMD ["node", "index.js"]
