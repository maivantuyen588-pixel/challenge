This application have feature for CRUD book
All the env variable is still hard code
Test case cover controller and service layer

To run application locally:
1. install docker and run a mysql container by command: docker run --name my-mysql-db -e MYSQL_ROOT_PASSWORD=123456 -d mysql:8.0
2. connect to mysql and create database "test" and table "books" by sql query:
  CREATE DATABASE test;
  USE test;
  CREATE TABLE `books` (
    `id` int NOT NULL AUTO_INCREMENT,
    `title` varchar(255) NOT NULL,
    `author` varchar(255) NOT NULL,
    `published_date` timestamp NULL DEFAULT NULL,
    `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
    `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (`id`)
  ) ENGINE=InnoDB AUTO_INCREMENT=8 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

3. cd into root folder of the project and install all package by command: npm install
4. run service by command: npm start
5. run test case: npm test


After service running, these 5 feature is available:
Open terminal and run curl command to test

1. To create a book:
curl --location 'http://localhost:3000/book' \
--header 'Content-Type: application/json' \
--data '{
    "title": "Book2",
    "author": "Mark 2",
    "publishedDate": "2025-08-25T14:48:36+00:00"
}'

2. To get a book by id:
curl --location --request GET 'http://localhost:3000/book/6' \
--header 'Content-Type: application/json' \
--data '{
	"name": "Add your name in the body"
}'

3. To get all book:
curl --location --request GET 'http://localhost:3000/book' \
--header 'Content-Type: application/json' \
--data '{
	"name": "Add your name in the body"
}'

4. To update a book:
curl --location --request PUT 'http://localhost:3000/book/7' \
--header 'Content-Type: application/json' \
--data '{
	"title": "New title 31",
    "author": "Mark21"
}'

5. To delete a book:
curl --location --request DELETE 'http://localhost:3000/book/7' \
--data ''