# Warehouse Management System

A simple **Warehouse Management System** built using **Node.js**, **Express**, and **MongoDB**.  
This project includes authentication using JWT and secure password handling with bcrypt.

[Here’s the Complete Guide to Build a Vendor Management System in Laravel.](https://www.sevensquaretech.com/develop-vendor-management-system-laravel-source-code)

---

## 🚀 Features

- User Authentication with JWT (JSON Web Token)
- Secure password encryption using bcryptjs
- RESTful API built using Express
- MongoDB integration via Mongoose
- CORS enabled for secure cross-origin requests
- Automatic server restart using nodemon in development

---
[Here's the Complete Guide to Build a Warehouse Management System in NodeJS.](https://www.sevensquaretech.com/warehouse-management-system-nodejs-live-tracking-dispatch-code)

## 🛠️ Technologies Used

- **Node.js**
- **Express.js**
- **MongoDB** (with **Mongoose**)
- **JWT** for authentication
- **bcryptjs** for password encryption

---

## ⚙️ Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/SevenSquare-Tech/warehouse-management-system.git
   ```

2. Navigate to the project directory:

   ```bash
   cd warehouse-management-system
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Create a `.env` file in the root directory and add the following variables:
   ```env
   PORT=5000
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_secret_key
   ```

---

## ▶️ Usage

Start the development server using nodemon:

```bash
npm start
```

Your app will start on the defined `PORT` (default is 5000).  
Example URL: `http://localhost:5000/`

---

## 📁 Project Structure

```
warehouse-management-system/
├── index.js
├── package.json
├── .env (to be created)
├── /models
├── /routes
└── /controllers
```
