FROM mcr.microsoft.com/playwright:v1.65.1-noble
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
ENV TZ=Europe/Kyiv
ENV CI=true
ENV HOME=/root
CMD ["npx", "playwright", "test"]
