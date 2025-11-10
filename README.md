<h1 align="center">✨ LinkedIn Clone (MERN Stack) ✨</h1>

<p align="center">
  A full-featured <b>LinkedIn Clone</b> built with the <b>MERN Stack</b> — featuring authentication, connections, posts, comments, and a professional UI with Tailwind CSS and DaisyUI.
</p>

---

## 🚀 Demo

![App Demo](/frontend/public/screenshot-for-readme.png)

---

## 🧠 Overview

A complete LinkedIn-style social media application built using **MongoDB**, **Express**, **React**, and **Node.js**.  
It includes secure user authentication, profile management, image uploads, posts, comments, connection requests, and more — all designed to closely mirror LinkedIn’s user experience.

---

## ✨ Features

- 🔐 JWT Authentication (Register, Login, Logout)
- 👤 Create and Update User Profiles
- 🖼️ Upload Images for Posts and Profiles (Cloudinary)
- 📝 Create, Like, and Comment on Posts
- 🤝 Connection Requests (Send, Accept, Reject)
- 📰 Personalized Feed (View posts from connections)
- 💌 Welcome Emails with Mailtrap
- 💳 Stripe Payment Setup (Premium features)
- 🔔 Notifications System
- 🎨 Responsive UI using Tailwind CSS & DaisyUI
- 🛡️ Secure APIs with JWT & Cookie Authentication

---

## 🧰 Tech Stack

**Frontend:** React (Vite), Tailwind CSS, DaisyUI, TanStack Query  
**Backend:** Node.js, Express.js, MongoDB, Mongoose  
**Others:** JWT, Mailtrap, Cloudinary

---

## ⚙️ Environment Setup

Create a `.env` file inside the **backend** folder:

```bash
PORT=8000
MONGO_URI=<your_mongo_uri>
JWT_SECRET=<yourverystrongsecret>
NODE_ENV=development
MAILTRAP_TOKEN=<your_mailtrap_token>
EMAIL_FROM=mailtrap@demomailtrap.com
EMAIL_FROM_NAME=<Your_Name>
CLOUDINARY_API_KEY=<your_cloudinary_api_key>
CLOUDINARY_API_SECRET=<your_cloudinary_api_secret>
CLOUDINARY_CLOUD_NAME=<your_cloudinary_cloud_name>
CLIENT_URL=http://localhost:5173
```

---

## 🧩 Folder Structure

```
LinkedIn Clone/
│
├── backend/
│   ├── server.js
│   ├── routes/
│   ├── models/
│   ├── controllers/
│   └── lib/
│
├── frontend/
│   ├── src/
│   ├── dist/
│   ├── public/
│   └── package.json
│
└── README.md
```

---

## 🧱 Build & Run

### Build the app
```bash
npm run build
```

### Start the full application
```bash
npm start
```

Both the backend API and the frontend will run together on  
👉 **http://localhost:8000**

---

## 💻 Local Development (Hot Reload)

If you want to run both servers separately for development:

```bash
# Terminal 1 - Backend
cd backend
npm run dev

# Terminal 2 - Frontend
cd frontend
npm run dev
```

Frontend runs on `5173`, backend on `8000`.

---

## 📦 Deployment

Ready to deploy on **Render**, **Railway**, **Vercel**, or any Node hosting service.

1. Build the frontend:
   ```bash
   npm run build
   ```
2. Start the backend (it automatically serves the built frontend):
   ```bash
   npm start
   ```
3. Access your deployed app on your server’s URL.

---

## 🧑‍💻 Author

**Purnima Kesarwani**  
💼 MERN Stack Developer  
📧 purnimakesarwani47@example.com  

---

## ⭐ Support

If this project helped you, please consider giving it a ⭐ on GitHub!  
Your support helps keep this project alive and growing.

---

<h3 align="center">💙 Built with the MERN Stack and lots of ☕</h3>
