FROM node:18

WORKDIR /app

COPY package*.json ./

RUN npm install

COPY . .

# RUN npm run build -- --configuration production

# # Installer http-server pour servir les fichiers statiques
# RUN npm install -g http-server

# Exposer le port 4200
EXPOSE 4200

CMD ["npm", "run", "start"]