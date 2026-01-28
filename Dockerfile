FROM node:20-alpine

WORKDIR /app

# copy only package files first for better caching
COPY package*.json ./

# install dependencies
RUN npm install --omit=dev

# copy source code
COPY . .

EXPOSE 3000

CMD ["npm", "start"]
