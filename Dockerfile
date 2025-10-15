FROM node:22.20.0 AS build
WORKDIR /usr/src/app

COPY package.json package-lock.json ./
RUN npm install typescript && npm ci

COPY . .

RUN npm run build

FROM node:22.20.0
WORKDIR /usr/src/app

COPY --from=build /usr/src/app/node_modules ./node_modules
COPY --from=build /usr/src/app/dist ./dist

EXPOSE 3000
CMD ["node", "dist/index.js"]
