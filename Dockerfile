FROM node:latest

WORKDIR /api

COPY . /api

RUN npm install

EXPOSE 3000

ENTRYPOINT ["node", "api.js"]