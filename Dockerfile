FROM node:18.17.1

WORKDIR /app

# Copy package.json and package-lock.json first for dependency installation
COPY package*.json ./

# Clear npm cache and install dependencies
RUN npm config set registry https://registry.npmmirror.com/
RUN npm install 

# Copy the rest of the application code
COPY . .

# Build the application
RUN npm run build

EXPOSE 3000
ENV PORT 3000

CMD ["npm", "start"]
