FROM node:16.13.1 as server-build
WORKDIR /app
COPY ./package.json ./
COPY ./package-lock.json ./
COPY . .
RUN npm install
RUN npm run build api
RUN npm run generate
CMD ["node", "dist/apps/api/main.js"]
