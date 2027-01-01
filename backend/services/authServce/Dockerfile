FROM node

WORKDIR /app

COPY package*json ./

RUN npm install

COPY ./services/authServce/package*json ./services/authServce/

RUN cd services/authServce && npm install

COPY services/authServce ./services/authServce

COPY shared ./shared

WORKDIR /app/services/authServce

EXPOSE 3001

CMD [ "npm", "start" ]