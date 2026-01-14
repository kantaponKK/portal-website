# Use an official Node.js runtime as the base image
FROM node:20

# Set the working directory in the container
WORKDIR /app

# Set NODE_ENV globally (used by npm and Next.js during install and build)
# ENV NODE_ENV=production

# Set additional environment variables
# ENV NODE_TLS_REJECT_UNAUTHORIZED=0
# ENV NODE_OPTIONS=--dns-result-order=ipv4first

# Copy package.json and package-lock.json to the working directory
COPY package*.json ./

# Install project dependencies
RUN npm install

ENV GENERATE_SOURCEMAP=false
ENV NODE_ENV=production
ENV INLINE_RUNTIME_CHUNK=false
ENV IMAGE_INLINE_SIZE_LIMIT=0

# Copy the rest of the application code to the working directory
COPY . .

# Build the Next.js application for production
RUN npm run build

# Expose the port that the Next.js app will run on
EXPOSE 3000

# Start the Next.js application
CMD ["npm", "start"]