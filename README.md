Food Ordering App – Backend API
1. Project Description
The Food Ordering App is a backend application developed using Node.js, Express.js and MongoDB.
It provides RESTful APIs that allow customers to browse available meals, manage their shopping carts, place orders and track order statuses.
Administrators can manage food items and oversee customer orders.
2. Problem Being Solved
The application provides a backend solution for managing online food ordering operations.
It simplifies the process of browsing meals, creating orders, managing customer information and processing payments.
3. Target Users
Customers: Browse meals, manage carts, place orders and view order history.
Administrators: Manage food items, view customer orders and update order statuses.
4. MVP Features
User registration and login.
JWT authentication.
Role-based authorization.
Food listing and management.
Shopping cart management.
Order creation and management.
Order history.
Order status updates.
Request validation.
Centralized error handling.
Paystack payment integration.
Swagger API documentation.
5. Technology Stack
Node.js
Express.js
MongoDB
Mongoose
JSON Web Token (JWT)
bcrypt
Paystack
Swagger/OpenAPI
Git and GitHub
6. Database
The application uses MongoDB Atlas as its database.
Mongoose is used to define schemas and interact with the database.
Main database collections include:
Users
Foods
Carts
Orders
7. Project Structure
food-ordering-app/
│
├── src/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── validators/
│   ├── app.js
│   └── server.js
│
├── .env
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
8. Installation
Clone the repository:
git clone https://github.com/Emmanuel-Badejoko/Food-ordering-app.git
Navigate into the project directory:
cd Food-ordering-app
Install dependencies:
npm install
9. Environment Variables
Create a .env file in the project root.
Configure the environment variables required by the application, including:
PORT
MONGO_URI
JWT_SECRET
PAYSTACK_SECRET_KEY
Do not upload your actual environment variables or secret credentials to GitHub.
10. Running the Application
Start the development server:
npm run dev
The application runs on:
http://localhost:5000
11. API Documentation
Swagger/OpenAPI documentation is available at:
http://localhost:5000/api-docs
12. Main API Routes
Method
Endpoint
Purpose
POST
/api/auth/register
Register a user
POST
/api/auth/login
Login
GET
/api/foods
View available foods
GET
/api/foods/:id
View food details
POST
/api/cart
Add food to cart
GET
/api/cart
View cart
PUT
/api/cart/:foodId
Update cart quantity
DELETE
/api/cart/:foodId
Remove cart item
DELETE
/api/cart/clear
Clear cart
POST
/api/orders
Place an order
GET
/api/orders
View personal orders
GET
/api/orders/:id
View order details
GET
/api/orders/admin/all
View all orders (Admin)
PUT
/api/orders/admin/:id/status
Update order status (Admin)
POST
/api/payments/initialize
Initialize payment
POST
/api/payments/verify
Verify payment

13. Testing
The API has been manually tested using an API testing tool.
Testing includes:
User registration and login.
Authentication and authorization.
Food endpoints.
Cart operations.
Order creation and management.
Input validation.
Error responses.
Paystack payment initialization and verification.
Automated tests will be added as part of the project testing process.
14. Security
The application implements:
Password hashing.
JWT authentication.
Protected routes.
Role-based authorization.
Backend request validation.
Environment variables for sensitive configuration.
.gitignore protection for .env and node_modules.
15. Deployment
Production deployment is pending.
The production API URL will be added after deployment.
16. Author
Developed as an individual backend development capstone project for TS Academy.


