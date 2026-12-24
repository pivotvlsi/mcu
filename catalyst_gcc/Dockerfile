FROM alpine:3.21

RUN apk add --no-cache nodejs npm gcc-avr avr-libc binutils-avr

WORKDIR /app
COPY package.json ./
COPY index.js ./

EXPOSE 9000
CMD ["node", "index.js"]
