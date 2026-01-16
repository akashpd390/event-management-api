

# 🎉 Event Management API (MVP)

A **TypeScript-based RESTful API** for managing events with **JWT authentication**, **image uploads via Cloudinary**, **request validation using Zod**, and **interactive Swagger documentation**.

This project represents a **working MVP** and is designed to be extended with additional features in the future.

---

## 🚀 Features

* 🔐 **JWT Authentication**

  * User registration & login
  * Protected routes secured with Bearer tokens

* 📅 **Event Management**

  * Create, update, delete events
  * Fetch all events or a single event
  * Attend & unattend events
  * View event attendees

* 🖼️ **Image Uploads**

  * Event images uploaded to **Cloudinary**
  * Handled via `multer` + `multer-storage-cloudinary`

* 📜 **Swagger / OpenAPI Documentation**

  * Interactive API documentation
  * Try endpoints directly in the browser

* ✅ **Validation**

  * Request validation using **Zod**

* 🧠 **TypeScript**

  * Strong typing for safer and cleaner code

---

## 🛠️ Tech Stack

* **Node.js**
* **Express (v5)**
* **TypeScript**
* **MongoDB + Mongoose**
* **JWT (jsonwebtoken)**
* **Zod**
* **Multer + Cloudinary**
* **Swagger (swagger-jsdoc & swagger-ui-express)**

---

## 📂 Project Structure

```
src/
 ├── controllers/
 ├── models/
 ├── routes/
 ├── middlewares/
 ├── config/
 ├── docs/
 ├── types/
 ├── utils/
 ├── lib/
 ├── server.ts
 ├── app.ts
dist/
.env
tsconfig.json
package.json
```

---

## ⚙️ Environment Variables

Create a `.env` file in the root directory:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

---

## 📦 Installation

```bash
npm install
```

---

## 🧪 Development

```bash
npm run dev
```

Runs the server locally using **nodemon**.

---

## 🏗️ Build & Production

```bash
npm run build
npm start
```

* TypeScript compiled to `dist/`
* Production runs from compiled JavaScript

---

## 📘 API Documentation (Swagger)

You can access the interactive Swagger documentation **online** at:

[https://event-management-api-oe6q.onrender.com/api-docs/](https://event-management-api-oe6q.onrender.com/api-docs/)

This includes:

* Auth endpoints (register & login)
* JWT Bearer authentication
* Event CRUD operations
* Attend / unattend endpoints
* Multipart file upload support

---

## 🔐 Authentication

* Login returns a **JWT token**
* Use it in protected routes:

```
Authorization: Bearer <your_token>
```

Swagger UI supports Bearer token authentication for testing.

---

## 🧩 Scripts

```json
"scripts": {
  "dev": "npx nodemon",
  "build": "npx tsc",
  "start": "node dist/server.js"
}
```

---

## 📌 Current Status

✅ **Working MVP**
🚧 Open for improvements (roles, pagination, comments, payments, etc.)

---

## 📝 License

ISC

---

## 🙌 Author

Built as an MVP for learning and scalable backend development with **TypeScript & Express**.


