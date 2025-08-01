FROM node:latest
# COPY index.js /home/app/index.js
# COPY package.json  /home/app/package.json
# to copy all
COPY . /home/app  
RUN npm i -g nodemon
WORKDIR /home/app

RUN npm install

EXPOSE 4500

# CMD ["node" , "index"]
CMD [ "npm","run","dev" ]
