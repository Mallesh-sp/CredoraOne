FROM maven:3.9-eclipse-temurin-21 AS build
WORKDIR /project
COPY pom.xml .
COPY src src
RUN mvn -B package
FROM eclipse-temurin:21-jre
WORKDIR /app
COPY --from=build /project/target/credora-5.0.0.jar app.jar
RUN mkdir /app/keys && chown 10001 /app/keys
USER 10001
ENTRYPOINT ["java","-jar","app.jar","--server.address=0.0.0.0"]
