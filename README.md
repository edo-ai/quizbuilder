# QuizzBuilder

## Backend
### Set-up
Before to lunch the Quarkus project as usual (for example run it with intellij)
#### Set-up the DB :
- Go to backend/src/main/docker
- Change the user and password
- Run : ```docker-compose up -d```
- In ressources/application.properties change the name and password for the new ones

#### Set-up keys for JWT :
- Go to backend/src/main/ressources
- Run these 3 commands : 
    - ```openssl genrsa -out rsaPrivateKey.pem 2048```
    - ```openssl rsa -pubout -in rsaPrivateKey.pem -out publicKey.pem```
    - ```openssl pkcs8 -topk8 -nocrypt -inform pem -in rsaPrivateKey.pem -outform pem -out privateKey.pem```

#### Deploy the app
- ```cp app-sample.env app.env```

configure pour environment (api key, password, ...) in app.env


Run the following command
- ```cd backend```
- ```./mvnw clean package "-Dquarkus.container-image.build=true" "-DskipTests"``` (need JAVA installed and JAVA_HOME set)
- ```cd ..```
- ```docker-compose up -d```