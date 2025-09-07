# AutoHub - Secure E-Commerce Web Application

## Overview

AutoHub is a secure e-commerce web application for purchasing car models, built to demonstrate secure web development practices and address the OWASP Top 10 vulnerabilities. The application uses **Auth0** as a cloud-based Identity Provider (IDP) for authentication and access control via the OIDC protocol. Users can view their profile, purchase cars, and manage their orders. Admins can add new car models to the product list.

---

## Features

- **User Authentication:** Login and logout flow using OIDC (Auth0).
- **User Profile:** Displays authenticated user's username, name, email, contact number, and country.
- **Product Purchase:** Users can select a car, choose delivery date (excluding Sundays), time, location, quantity, and add a message.
- **Order Management:** Users can view all their past and upcoming orders.
- **Admin Panel:** Admins can add new car models to the product list.
- **Access Control:** Users can only view and manage their own orders. Admin-only features are protected.
- **OWASP Top 10 Mitigation:** Application is built to avoid common vulnerabilities such as SQL injection, XSS, CSRF, and authentication bypass.

---

## Technology Stack

- **Frontend:** React, Redux, Material UI, Auth0 React SDK
- **Backend:** Node.js, Express, MongoDB (Mongoose)
- **Authentication:** Auth0 (OIDC)
- **Database:** MongoDB Atlas
- **HTTPS:** Configure HTTPS in production (see instructions below)

---

## Security Considerations

- **No SQL Injection:** Uses Mongoose ORM for all DB operations.
- **No XSS:** All user input is sanitized and output is escaped.
- **No CSRF:** Uses JWT tokens in Authorization headers, not cookies.
- **Authentication Bypass Prevention:** All protected routes validate the access token and user role.
- **Sensitive Data:** No secrets or credentials are committed to the repository. Use `.env` files for configuration.

---

## Configuration

### 1. **Environment Variables**

Create a `.env` file in both `backend` and `frontend` folders.

**Backend `.env` Example:**
```
MONGO_URI=your_mongodb_connection_string
AUTH0_DOMAIN=your-auth0-domain
AUTH0_AUDIENCE=your-auth0-api-identifier
```

**Frontend `.env` Example:**
```
VITE_AUTH0_DOMAIN=your-auth0-domain
VITE_AUTH0_CLIENT_ID=your-auth0-client-id
VITE_AUTH0_AUDIENCE=your-auth0-api-identifier
```

**Note:** Never commit `.env` files to GitHub.

---

### 2. **Database Setup**

Create a MongoDB database and collections for `users`, `cars`, and `orders`.

**Sample MongoDB creation script:**
```js
use autohub;
db.createCollection("users");
db.createCollection("cars");
db.createCollection("orders");
```

---

### 3. **Running the Application**

#### **Backend**

```sh
cd backend
npm install
npm start
```

#### **Frontend**

```sh
cd frontend
npm install
npm run dev
```

---

### 4. **HTTPS Configuration**

For local development, you can use [mkcert](https://github.com/FiloSottile/mkcert) to generate local SSL certificates and configure Express and Vite to use HTTPS.

---

## Deployment

You can deploy the backend on a Node.js server (e.g., Heroku, Render) and the frontend on Vercel, Netlify, or similar platforms.  
**For Tomcat deployment:**  
If you need to deploy on Tomcat, use a Java backend and package as a WAR file. For this Node.js project, deploy on Node.js-compatible platforms.

---

## Access Control

- **User Orders:** Only authenticated users can view and manage their own orders.
- **Admin Features:** Only users with `role: "admin"` in MongoDB can add new car models.

---

## How to Assign Admin Role

1. Sign up as a normal user via Auth0.
2. In MongoDB Atlas, find your user document in the `users` collection.
3. Set `"role": "admin"` for your user.

---

## OWASP Top 10 Mitigation Summary

| Vulnerability         | Mitigation Approach                                      |
|----------------------|----------------------------------------------------------|
| Injection            | Mongoose ORM, no raw queries                             |
| Broken Auth          | Auth0 OIDC, JWT validation                               |
| Sensitive Data       | .env files, HTTPS, no secrets in repo                    |
| XSS                  | React auto-escapes output, input validation              |
| CSRF                 | JWT in Authorization header, not cookies                 |
| Security Misconfig   | Secure headers, HTTPS, environment configs               |
| Access Control       | Role-based checks, token validation                      |
| ...                  | ...                                                      |

---

## Instructions for Reviewers

- Clone the repository.
- Add your own `.env` files as described above.
- Run backend and frontend as described.
- Use Auth0 for authentication.
- Test user and admin flows.

---

## Repository

**GitHub:** (https://github.com/navonsanjuni/AutoHub.git)

---

## Blog

**Blog:** (https://navonsanjuni178.medium.com/building-autohub-secure-car-e-commerce-with-auth0-and-owasp-top-10-mitigation-cde760b506d4)

---

## Database Creation Script

See above for MongoDB creation script.

---

## Notes

- All credentials and secrets must be configured via `.env` files.
- Do not commit `.env` or sensitive files to GitHub.
- For any questions, contact the author.

---

## Author

- **Student ID:** SE2021061
- **Name:** S.N.Sanjuni

---
