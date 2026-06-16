# 📅 Booking System API

A robust, enterprise-ready RESTful Booking System API built with **Node.js (ESM)**, **Express**, and **Sequelize ORM** using **MySQL**. This application features secure JWT authentication, role-based access control (RBAC), automatic email notifications via Nodemailer, custom error handling, and server-side pagination.

---

## 🚀 Completed & Integrated Features

The project is fully structured and implemented with the following capabilities:

### 1. 🔐 Authentication & Authorization (`/auth`)
*   **User Registration (`POST /auth/register`)**: Creates a new user with hashed passwords (using `bcrypt`) and automatically generates a 4-digit verification code sent via email.
*   **Email Confirmation (`POST /auth/confirm`)**: Verifies the user's email address by validating the sent 4-digit verification code.
*   **Resend Verification Code (`POST /auth/resend-code`)**: Generates and resends a new verification code to the user's email.
*   **User Login (`POST /auth/login`)**: Validates credentials of verified users and issues a JSON Web Token (JWT) containing user ID, email, and role.
*   **Role-Based Middleware (`authenticateJWT`)**: Intercepts requests, validates the JWT, and enforces access control list based on user roles (`admin` or `user`).

### 2. 👥 User Management (`/users`)
*   **Fetch All Users (`GET /users`)**: Admins can retrieve a list of all registered users.
*   **Fetch User by ID (`GET /users/:id`)**: Users can retrieve their own profiles, while admins can retrieve any user profile.
*   **Update User (`PUT /users/:id`)**: Allows users and admins to update profile details.
*   **Delete User (`DELETE /users/:id`)**: Allows users and admins to remove user accounts.

### 3. 🗓 Booking Management (`/bookings`)
*   **Create Booking (`POST /bookings`)**: Authenticated users (and admins) can create a booking with a specified date and time.
*   **Get All Bookings (`GET /bookings`)**: Admin-only endpoint to retrieve all system bookings, supported by server-side pagination.
*   **Get My Bookings (`GET /bookings/my`)**: Users can retrieve their own bookings with pagination.
*   **Get Booking by ID (`GET /bookings/:id`)**: Admins can fetch specific booking details.
*   **Update Booking (`PUT /bookings/:id`)**: Admins can update booking details. An email notification is automatically sent to the booking owner.
*   **Delete Booking (`DELETE /bookings/:id`)**: Admins can delete bookings. An email notification is sent to the user.
*   **Update Booking Status (`PATCH /bookings/:id/status`)**: Admins can change booking status (e.g., `pending`, `confirmed`, `cancelled`). Automatically notifies the user via email.

---

## 🛠 Tech Stack

*   **Runtime**: Node.js (ES Module support)
*   **Framework**: Express.js
*   **Database ORM**: Sequelize (v6)
*   **Database Engine**: MySQL (via `mysql2`)
*   **Security & Auth**: JSON Web Tokens (`jsonwebtoken`), `bcrypt` (password hashing), `nanoid` (for verification code generation)
*   **Communications**: Nodemailer (Gmail SMTP integration)
*   **Process Manager (Dev)**: Nodemon

---

## 📂 Project Directory Structure

```text
booking-system/
├── Database/                   # Database configurations & models
│   ├── models/
│   │   ├── booking.model.js    # Booking schema (id, userId, date, time, status)
│   │   └── user.model.js       # User schema (id, name, email, password, role, isConfirmed, code)
│   ├── associations.js         # Define model relationships (One-to-Many User -> Bookings)
│   ├── config.js               # Sequelize instance configuration
│   ├── connection.js           # Database sync function (alter: true)
│   └── roles.js                # Roles constant definition (admin, user)
├── src/
│   ├── middlewares/
│   │   ├── authMiddleware.js   # JWT validation & RBAC handler
│   │   └── globalErrorHandler.js # Global Express error response handler
│   ├── modules/                # Business logic organized by modules
│   │   ├── auth/               # Auth endpoints (controller, data layer, router, service)
│   │   ├── booking/            # Booking endpoints (controller, data layer, router, service)
│   │   └── user/               # User endpoints (controller, data layer, router, service)
│   ├── utils/                  # Helper utilities
│   │   ├── email/
│   │   │   └── nodemailer.js   # Nodemailer email sender wrapper
│   │   ├── hashing/
│   │   │   └── hash.js         # Hashing utilities
│   │   ├── AppError.js         # Custom AppError class for clean error propagation
│   │   ├── asyncHandler.js     # Express async wrapper to catch unhandled rejections
│   │   ├── generateCode.js     # Verification code generator
│   │   └── pagination.js       # Pagination utility (limits, offsets, metadata generator)
│   └── routes.js               # Mounts API modules onto Express app instance
├── .env.example                # Template for environment settings
├── index.js                    # Server bootstrap and database connection initialization
├── package.json                # Dependencies and dev scripts
└── README.md                   # Project documentation
```

---

## 🔐 Roles & Access Control Matrix

| Endpoint | HTTP Method | Allowed Roles | Middleware Required | Notes / Behavior |
| :--- | :--- | :--- | :--- | :--- |
| `/auth/register` | `POST` | Public | None | Generates and sends a 4-digit email code. |
| `/auth/login` | `POST` | Public | None | Only verified users (`isConfirmed: true`) can login. |
| `/auth/confirm` | `POST` | Public | None | Updates status `isConfirmed` to `true`. |
| `/users` | `GET` | `admin` | JWT + Role check | Returns all users. |
| `/users/:id` | `GET` | `admin`, `user` | JWT + Role check | User can only fetch their own ID. Admin can fetch any. |
| `/users/:id` | `PUT` | `admin`, `user` | JWT + Role check | Allows modifying profile info. |
| `/users/:id` | `DELETE`| `admin`, `user` | JWT + Role check | Deletes user from database. |
| `/bookings` | `POST` | `admin`, `user` | JWT + Role check | Creates a booking for the active user. |
| `/bookings` | `GET` | `admin` | JWT + Role check | Returns all bookings with pagination metadata. |
| `/bookings/my` | `GET` | `admin`, `user` | JWT + Role check | Returns active user's bookings with pagination. |
| `/bookings/:id` | `GET` | `admin` | JWT + Role check | Fetches single booking details. |
| `/bookings/:id` | `PUT` | `admin` | JWT + Role check | Updates booking and sends confirmation email. |
| `/bookings/:id` | `DELETE`| `admin` | JWT + Role check | Deletes booking and sends cancellation email. |
| `/bookings/:id/status`| `PATCH`| `admin` | JWT + Role check | Updates status & emails the user. |

---

## 🛠 Setup & Installation Instructions

### 1. Prerequisite configuration
Create a `.env` file in the root directory based on `.env.example`:
```ini
PORT=5000
DB_HOST=127.0.0.1
DB_NAME=booking_db
DB_USER=root
DB_PASSWORD=your_password
DB_DIALECT=mysql
JWT_SECRET=your_super_secret_jwt_key
EMAIL=your_gmail_address@gmail.com
EMAIL_PASS=your_gmail_app_password
```

> [!NOTE]
> For email notifications to work, you should use a Gmail account and generate an **App Password** from your Google Account settings, rather than your standard account password.

### 2. Install Dependencies
```bash
npm install
```

### 3. Run Development Server
```bash
npm run dev
```

---

## ⚠️ Important Developer Notes

Please note the following implementation quirks and considerations in this project:

1. **Authorization Header Format**: The `authenticateJWT` middleware extracts the token directly from `req.headers.authorization` without parsing a `Bearer ` prefix. When sending requests in Postman or custom frontends, make sure to supply the raw token directly into the `Authorization` header:
   ```http
   Authorization: <token_string>
   ```
2. **Environment Variable Naming**: In `Database/config.js`, the database password env variable is imported as `process.env.DB_PASS` (mapped to `DB_PASS`), whereas in `.env.example` it is written as `DB_PASSWORD`. Make sure your `.env` contains:
   ```ini
   DB_PASS=your_database_password
   ```
3. **Import Case Sensitivity (Linux / macOS)**:
   * In `src/modules/auth/auth.data.js` and `src/modules/user/user.data.js`, imports refer to the path `../../../database/...` in lowercase.
   * On Windows machines, this resolves fine because the file system is case-insensitive.
   * If deploying to Linux or inside Docker containers, you will need to standardize the folder reference to match the capitalized directory name `Database` (e.g. `../../../Database/models/...`).
