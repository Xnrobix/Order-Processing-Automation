# Order Processing Automation

A personal portfolio project focused on building a REST API for order processing using Node.js, Express.js, and PostgreSQL.

The application receives customer orders, validates incoming data, calculates order totals, and stores orders and their items in a PostgreSQL database. It also provides endpoints for retrieving all orders or a specific order by its number.

## Features

- REST API built with Express.js.
- JSON request body parsing.
- Order and customer data validation.
- Email format validation.
- Product, quantity, and price validation.
- Automatic order total calculation.
- PostgreSQL database integration.
- Persistent storage of orders and order items.
- Database transactions (`BEGIN`, `COMMIT`, `ROLLBACK`).
- Parameterized SQL queries.
- Duplicate order detection.
- Error handling with appropriate HTTP status codes.
- Retrieve all orders.
- Retrieve a specific order by its order number.

## Technologies

- Node.js
- Express.js
- JavaScript
- PostgreSQL
- node-postgres (`pg`)
- dotenv
- Postman
- Git and GitHub

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Checks API availability |
| POST | `/api/orders` | Validates and saves a new order |
| GET | `/api/orders` | Retrieves all orders with their items |
| GET | `/api/orders/:orderNumber` | Retrieves a specific order by its number |

## Example Request

**POST `/api/orders`**

```json
{
  "order_id": "ORD-1001",
  "customer": {
    "name": "Alex",
    "email": "alex@example.com"
  },
  "items": [
    {
      "product": "Laptop",
      "quantity": 1,
      "price": 799.99
    },
    {
      "product": "Mouse",
      "quantity": 2,
      "price": 29.99
    }
  ]
}
```

## Example Response

**HTTP 201 Created**

```json
{
  "message": "Order received successfully and order total calculated successfully",
  "orderId": 1,
  "orderNumber": "ORD-1001",
  "orderTotal": 859.97
}
```

## Example: Retrieve All Orders

**GET `/api/orders`**

Returns all stored orders, including their associated items.

**HTTP 200 OK**

```json
{
  "orders": [
    {
      "id": 1,
      "order_number": "ORD-1001",
      "customer_name": "Alex",
      "customer_email": "alex@example.com",
      "items": [
        {
          "product": "Laptop",
          "quantity": 1,
          "price": 799.99
        },
        {
          "product": "Mouse",
          "quantity": 2,
          "price": 29.99
        }
      ]
    }
  ],
  "message": "Orders retrieved successfully"
}
```

## Example: Retrieve a Specific Order

**GET `/api/orders/ORD-1001`**

Returns a specific order identified by its order number.

**HTTP 200 OK**

```json
{
  "order": {
    "order_number": "ORD-1001",
    "customer_name": "Alex",
    "id": 1,
    "customer_email": "alex@example.com",
    "items": [
      {
        "product": "Laptop",
        "quantity": 1,
        "price": 799.99
      }
    ]
  },
  "message": "Order retrieved successfully"
}
```

If the requested order does not exist, the API returns `404 Not Found`.

## Error Handling

The API uses the following HTTP status codes:

| Status Code | Description |
|---|---|
| 200 | Request completed successfully |
| 201 | Order created successfully |
| 400 | Invalid order data |
| 404 | Order not found |
| 409 | Duplicate order number |
| 500 | Internal server error |

## Database Structure

The application uses two PostgreSQL tables:

- `orders` — stores customer information, order number, total price, and creation timestamp.
- `order_items` — stores individual products associated with an order.

The relationship between the tables is implemented using a foreign key.

Order creation uses database transactions to ensure that the order and its items are saved together. If an operation fails, the transaction is rolled back.

## Installation and Setup

### Prerequisites

- Node.js and npm
- PostgreSQL
- Git

### 1. Clone the repository

```bash
git clone https://github.com/Xnrobix/Order-Processing-Automation.git 
cd Order-Processing-Automation
```

### 2. Install dependencies

```bash
npm install
```

### 3. Create the database

Create a PostgreSQL database named:

```text
order_processing_db
```

Create the following tables:

```sql
CREATE TABLE orders (
    id SERIAL PRIMARY KEY,
    order_number VARCHAR(50) UNIQUE NOT NULL,
    customer_name VARCHAR(100) NOT NULL,
    customer_email VARCHAR(255) NOT NULL,
    total NUMERIC(12, 2) NOT NULL,
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE order_items (
    id SERIAL PRIMARY KEY,
    order_id INTEGER NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
    product VARCHAR(150) NOT NULL,
    quantity INTEGER NOT NULL CHECK(quantity > 0),
    price NUMERIC(12, 2) NOT NULL CHECK(price > 0)
);
```

### 4. Configure environment variables

Create a `.env` file in the project root:

```env
DB_HOST=localhost
DB_PORT=5432
DB_NAME=order_processing_db
DB_USER=your_database_user
DB_PASSWORD=your_database_password
PORT=3000
```

Replace the database credentials with your own.

**Important:** Do not commit the `.env` file or database credentials to GitHub.

### 5. Start the server

```bash
npm start
```

The API will be available at:

```text
http://localhost:3000
```
## Architecture

The following diagram illustrates the order processing workflow and the main application components.

```mermaid
flowchart TD
    A[Client / Postman] --> B[Express.js API]

    B --> C{Request type}

    C -->|POST /api/orders| D[Order Validator]
    D -->|Valid data| E[Order Calculator]
    E --> F[Order Repository]
    F --> G[(PostgreSQL Database)]
    G --> H[HTTP 201 Created]

    C -->|GET requests| F
    F --> G
    G --> I[HTTP Response]

    D -->|Invalid data| J[HTTP 400 Bad Request]
    F -->|Duplicate order| K[HTTP 409 Conflict]
    F -->|Database error| L[HTTP 500 Internal Server Error]
```

## Project Structure

```text
order-processing-automation/
├── src/
│   ├── config/
│   │   └── db.js
│   ├── models/
│   │   └── orderRepository.js
│   ├── validators/
│   │   └── orderValidator.js
│   └── server.js
├── utils/
│   └── orderCalculator.js
├── .env
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

## Testing

The API has been manually tested using Postman.

Tested scenarios include:

- Successful order creation.
- Invalid order data.
- Invalid email format.
- Invalid product quantity.
- Empty order items.
- Duplicate order numbers.
- Database transaction rollback after a failed operation.
- Retrieving all orders.
- Retrieving an existing order.
- Handling requests for non-existing orders.

## Future Improvements

- Automated API testing.
- Improved financial precision for monetary calculations.
- Integration with external automation platforms such as Make or n8n.
- Additional API features and validation rules.

## Project Status

Core functionality implemented.

This is a personal learning and portfolio project demonstrating REST API development, JavaScript, PostgreSQL integration, SQL queries, database transactions, and error handling.

