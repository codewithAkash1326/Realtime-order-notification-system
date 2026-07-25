# Real-Time Order Notification System

## Overview

This project is a real-time order notification system built using **Express.js**, **PostgreSQL**, and **Socket.IO**.

The application automatically notifies all connected clients whenever an order is **inserted, updated, or deleted** in the PostgreSQL database. Instead of continuously polling the database, the system uses **PostgreSQL LISTEN/NOTIFY** and database triggers to provide real-time updates.

This project was developed as a demonstration of building an efficient event-driven backend system.

---

# Features

* Real-time order updates
* Express.js REST API
* PostgreSQL Cloud Database
* PostgreSQL Trigger & Function
* PostgreSQL LISTEN / NOTIFY
* Socket.IO based real-time communication
* Automatic database initialization
* No client polling
* Clean modular architecture

---

# Tech Stack

| Technology | Purpose                 |
| ---------- | ----------------------- |
| Node.js    | Runtime                 |
| Express.js | Backend Framework       |
| PostgreSQL | Database                |
| Socket.IO  | Real-time Communication |
| pg         | PostgreSQL Driver       |
| dotenv     | Environment Variables   |

---

# Project Structure

```text
realtime-orders/
│
├── public/
│   └── index.html
│
├── sql/
│   ├── schema.sql
│   └── trigger.sql
│
├── src/
│   ├── config/
│   │   └── db.js
│   │
│   ├── controllers/
│   │   └── orderController.js
│   │
│   ├── database/
│   │   └── initDatabase.js
│   │
│   ├── listener/
│   │   └── listener.js
│   │
│   ├── routes/
│   │   └── orderRoutes.js
│   │
│   ├── websocket/
│   │   └── socket.js
│   │
│   └── server.js
│
├── .env.example
├── package.json
└── README.md
```

---

# System Architecture

```text
                    Browser
                        │
                Socket.IO Client
                        │
                  WebSocket
                        │
                Express.js Server
                        │
          LISTEN order_changes Channel
                        │
                 PostgreSQL Database
                        │
            Trigger + pg_notify()
                        │
                  orders Table
```

---

# Application Flow

### 1. Client Connection

The browser connects to the Express server using Socket.IO.

↓

### 2. Database Listener

When the server starts, it creates a persistent PostgreSQL connection and executes:

```sql
LISTEN order_changes;
```

Now Express waits for notifications from PostgreSQL.

↓

### 3. Database Change

Whenever an order is inserted, updated, or deleted, PostgreSQL automatically executes the trigger.

↓

### 4. Trigger Execution

The trigger calls the PostgreSQL function.

↓

### 5. Notification

The function executes:

```sql
pg_notify('order_changes', payload);
```

↓

### 6. Express Receives Notification

The listener receives the notification immediately without polling.

↓

### 7. Broadcast

Express broadcasts the update using Socket.IO.

↓

### 8. Browser Updates

Every connected browser receives the latest order update instantly.

---

# Database Initialization

When the application starts, it automatically performs the following tasks:

* Connects to PostgreSQL
* Creates the `orders` table if it does not already exist
* Creates the PostgreSQL notification function
* Creates the database trigger
* Starts listening for database notifications

No manual SQL execution is required after configuring the database connection.

---

# Setup Instructions

## Prerequisites

* Node.js (v18 or above)
* npm
* PostgreSQL database (Cloud or Local)

Compatible with:

* Neon
* Supabase
* Railway
* AWS RDS
* Local PostgreSQL

---

## Step 1

Clone the repository.

```bash
git clone <repository-url>

cd realtime-orders
```

---

## Step 2

Install all required dependencies listed in `package.json`.

This command will automatically download and install all necessary packages such as:

* express
* pg (PostgreSQL client)
* socket.io
* dotenv
* nodemon (for development)

```bash
npm install
```

---

## Step 3

Create a PostgreSQL database using your preferred provider.

Copy the PostgreSQL connection string.

---

## Step 4

Create a `.env` file in the project root.

Example:

```env
PORT=3000

DATABASE_URL=your_postgresql_connection_string
```

---

## Step 5

Start the application.

Development:

```bash
npm run dev
```

Production:

```bash
npm start
```

During startup, the application automatically initializes the required database objects.

---

## Step 6

Open the application.

```
http://localhost:3000
```

---

# API Endpoints

## Get All Orders

```
GET /orders
```

Returns all orders.

---

## Create Order

```
POST /orders
```

Example Request

```json
{
    "customer_name": "Akash",
    "product_name": "Laptop",
    "status": "Pending"
}
```

---

## Update Order

```
PUT /orders/:id
```

Supports partial updates.

Example

```json
{
    "status": "Delivered"
}
```

or

```json
{
    "product_name": "MacBook Pro"
}
```

or

```json
{
    "customer_name": "Rahul",
    "status": "Shipped"
}
```

---

## Delete Order

```
DELETE /orders/:id
```

Deletes the specified order.

---

# Testing the Application

### Method 1

Open two browser tabs.

Create or update an order using Postman.

Both browser tabs will receive the update immediately.

---

### Method 2

Update the database directly using any PostgreSQL client.

Example:

```sql
UPDATE orders
SET status = 'Delivered'
WHERE id = 1;
```

The browser will automatically display the updated status without refreshing.

---

# Why LISTEN/NOTIFY?

Traditional polling repeatedly checks the database for changes.

```
Client

↓

GET /orders

↓

No Change

↓

GET /orders

↓

No Change

↓

GET /orders
```

This produces unnecessary database queries.

Instead, PostgreSQL sends notifications only when data changes.

```
Database Change

↓

Trigger

↓

pg_notify()

↓

Express Listener

↓

Socket.IO

↓

Connected Clients
```

Benefits:

* Reduced database load
* Lower network traffic
* Instant updates
* Event-driven architecture
* Better scalability

---

# Design Decisions

### Express.js

Chosen for its lightweight architecture and excellent support for REST APIs and WebSockets.

### PostgreSQL LISTEN/NOTIFY

Provides a built-in publish/subscribe mechanism for real-time database events without requiring additional infrastructure.

### Socket.IO

Enables reliable real-time communication between the backend and connected browser clients.

### Automatic Database Initialization

The backend automatically creates the required database objects during startup, simplifying project setup and improving reproducibility.

---

# Future Improvements

* JWT Authentication
* Docker Support
* Redis Pub/Sub
* Kafka or RabbitMQ
* Role-based Authorization
* Unit & Integration Tests
* CI/CD Pipeline
* Logging & Monitoring

---

# Assignment Requirements Covered

* ✔ Real-time client notifications
* ✔ Automatic database change detection
* ✔ No polling
* ✔ Express.js backend
* ✔ PostgreSQL database
* ✔ Browser client
* ✔ Clean project architecture
* ✔ Modular codebase
* ✔ Documentation
* ✔ Automatic database setup

---

# Author

**Akash Chaudhary**
