FROM alpine:3.19

RUN apk add --no-cache nodejs npm avr-gcc avr-libc binutils-avr

WORKDIR /app
COPY package.json ./
RUN npm ci --production
COPY index.js ./

EXPOSE 9000
CMD ["node", "index.js"]
