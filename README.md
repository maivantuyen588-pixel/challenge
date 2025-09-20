# Node.js + MySQL Product Service

## 🚀 Setup & Run

This project uses **Docker Compose** to run both the Node.js service and MySQL database.  

### 1. Start the project
Run:

```bash
docker compose up
```

This will:
- Build service image and run test case.
- Start the MySQL container and the Node.js service.
- Automatically create the **database**.
- Automatically run **migrations** to initialize tables.

Node.js service runs at:  
👉 `http://localhost:3000`

---

## 📌 API Test (cURL Examples)

### 1. Create a product
```bash
curl --location 'http://localhost:3000/api/v1/product' \
--header 'Content-Type: application/json' \
--data '{
    "name": "Product 9",
    "category": "pants",
    "price": 19000
}'
```

### 2. Get a product by ID
```bash
curl --location --request GET 'http://localhost:3000/api/v1/product/8' \
--header 'Content-Type: application/json' \'
```

### 3. Get all products (with pagination)
```bash
curl --location --request GET 'http://localhost:3000/api/v1/product?page=1&size=5&category=shirt' \
--header 'Content-Type: application/json' \'
```

### 4. Update a product
```bash
curl --location --request PUT 'http://localhost:3000/api/v1/product/8' \
--header 'Content-Type: application/json' \
--data '{
    "name": "Product 10"
}'
```

### 5. Delete a product
```bash
curl --location --request DELETE 'http://localhost:3000/api/v1/product/1' \
--data ''
```

---

## ✅ Notes
- Database and migrations are automatically executed when you run `docker compose up`.
- Base endpoint: `http://localhost:3000/api/v1/product`.