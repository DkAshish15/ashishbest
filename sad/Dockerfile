FROM node:latest
WORKDIR /usedfor
COPY . .
COPY  package.json /usedfor/
RUN npm install
EXPOSE 3000
CMD ["npm","start"]
