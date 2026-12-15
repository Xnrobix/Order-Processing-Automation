# Order Processing Automation

A personal portfolio project focused on building a REST API for order processing using Node.js and Express.

The application receives customer orders, validates incoming data, and automatically calculates the total order price.

## Current Features

- REST API built with Express.js.
- JSON request body parsing.
- Order data validation.
- Customer information validation.
- Email format validation.
- Product and quantity validation.
- Automatic order total calculation.
- HTTP status codes for successful and invalid requests.

## Technologies

- Node.js
- Express.js
- JavaScript
- Postman
- PostgreSQL (planned integration)

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Checks API availability |
| POST | `/api/orders` | Receives and validates an order, then calculates its total |

## Example Request

`POST /api/orders`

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

HTTP `201 Created`

```json
{
  "message": "Order received successfully and order total calculated successfully",
  "receivedOrder": {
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
  },
  "orderTotal": 859.97
}
```

## Installation and Setup

1. Clone the repository:

```bash
git clone YOUR_REPOSITORY_URL
```

2. Navigate to the project directory:

```bash
cd order-processing-automation
```

3. Install dependencies:

```bash
npm install
```

4. Start the server:

```bash
npm start
```

The API will be available at:

`http://localhost:3000`

## Project Structure

```text
order-processing-automation/
├── src/
│   ├── server.js
│   ├── validators/
│   │   └── orderValidator.js
│   └── utils/
│       └── orderCalculator.js
├── package.json
├── package-lock.json
└── README.md
```

## Planned Improvements

- PostgreSQL database integration.
- Persistent order storage.
- Database transactions.
- Improved error handling.
- Automated API testing.
- Integration with external automation tools.

## Project Status

Currently under development.

This is a personal learning and portfolio project.