FROM node:20-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .
RUN npx prisma generate

EXPOSE 4000

# Apply migrations then start the API. Seed manually with: npm run db:seed
CMD ["sh", "-c", "npx prisma migrate deploy && node src/server.js"]
