FROM node:latest

COPY . .

WORKDIR /api

RUN npm install 

EXPOSE 8000

ENTRYPOINT [ "node","api.js"]