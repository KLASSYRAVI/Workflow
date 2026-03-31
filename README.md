# Event-Driven Order Processing System

A production-quality demonstration of modern backend architecture using an event-driven microservices approach.

## 🚀 Architecture Specs
- **Backend**: Java 21, Spring Boot 3.2, Spring Cloud, Kafka, Redis, PostgreSQL.
- **Frontend**: React (Vite), Tailwind CSS, Framer Motion.
- **Infrastructure**: Docker Desktop / Docker Compose setup.

## 📦 Services

There are 4 distinct microservices that communicate purely asynchronously using Kafka:

1. **Order Service** (`:8081`): REST endpoint to receive orders. Saves to Postgres and emits `order-created` event.
2. **Inventory Service** (`:8082`): Intercepts `order-created`. Optimistically checks Redis/Postgres for stock, reserves it, then emits `inventory-reserved`.
3. **Payment Service** (`:8083`): Wait for `inventory-reserved`. Processes payment logically, validates mock flow, then emits `payment-completed`.
4. **Notification Service** (`:8084`): Consumes `payment-completed`. Stores final outcome and metrics to alert users.

## 💻 Tech Choices Rationale
- **Kafka** acts as the decentralized nervous system, ensuring high-throughput, fault-tolerant messaging without typical HTTP overhead limitations.
- **Microservices Layering** allows teams to scale and develop domain boundaries (Ordering vs Payment) completely independently.
- **React Frontend** visually maps standard API polling to simulate real-time socket connections for an aesthetic portfolio addition.

## 🔧 How to Run

1. Ensure Docker Desktop is running.
2. Ensure you have Node.js installed to view frontend.
3. Open a terminal in the root folder.
4. Run `docker-compose up -d --build`. This starts Postgres, Redis, Zookeeper, Kafka, and the 4 backend Spring Boot services simultaneously.
5. In another terminal, navigate to `frontend` and run:
   ```bash
   npm install
   npm run dev
   ```
6. Visit `http://localhost:5173` to interact with the system. Create orders and watch the live event logs trace the flow across services in real-time.

> Note: Wait a minute for Kafka to finish internal setups before the Spring Boot apps can successfully bind topics.
