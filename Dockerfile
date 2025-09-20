FROM node:20-alpine

WORKDIR /usr/src/app

COPY --chown=node:node . .

RUN mkdir -p /usr/src/app/node_modules && chown -R node:node /usr/src/app

USER node

RUN npm install

RUN npm run build

RUN npm test

EXPOSE $PORT