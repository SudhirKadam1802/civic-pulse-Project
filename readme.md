# 🌐 Civic Pulse

[![Live Demo](https://img.shields.io/badge/Demo-Live--Now-green?style=for-the-badge)](https://civic-pulse-sage.vercel.app/)

Civic Pulse is a citizen feedback and complaint management platform aimed at bridging the gap between the public and government services. It enables users to file complaints or provide feedback on government departments such as **Healthcare**, **Transport**, **Municipal Services**, **Public Sector Utilities**, and more. The platform offers secure tracking, sentiment analysis, and a powerful admin dashboard to monitor and resolve issues efficiently.

---

## 🚀 Features

### 👥 For Users:

* ✅ Submit complaints or feedback across multiple government sectors.
* 🔐 Receive a **unique tracking ID** to follow complaint progress.
* 🔍 View real-time status updates.
* ✉️ Sentiment-based feedback tagging using the **Sentiment library**.

### 🛠️ For Admins:

* 📊 Admin dashboard to:

  * View and manage complaints.
  * Update status and track complaint progress.
  * Analyze feedback with **sentiment insights**.
  * Generate downloadable reports.
* 🔒 **JWT Authentication** for secure and role-based access.

---

## 🛡️ Tech Stack

| Frontend           | Backend              | Database | Auth & Security    | AI/ML             |
| ------------------ | -------------------- | -------- | ------------------ | ----------------- |
| React + JavaScript | Node.js + Express.js | MongoDB  | JWT Authentication | Sentiment Library |

---

## 📸 Screenshots

**User View**

![User View](./img/home.png) 

**Admin View**
![Admin View](./img/admin1.png) 


![Admin View](./img/admin2.png) 


![Admin View](./img/admin3.png) 

---

## 🔗 Live Demo

🌐 **[Try it now](https://civic-pulse-sage.vercel.app/)**

Use the demo credentials below to explore the platform:

```bash
Admin Login
Email: admin@example.com
Password: admin123
```

---

## 🛠️ How to Run Locally

### 1. Clone the repository

```bash
git clone https://github.com/shubhamsomwanshi11/civic-pulse.git
cd civic-pulse
```

### 2. Setup Frontend

```bash
cd client
npm install
npm run dev
```

### 3. Setup Backend

```bash
cd server
npm install
npm run dev
```

Make sure to configure `.env` for the backend with:

```env
MONGO_URI=your_mongodb_connection
JWT_SECRET=your_jwt_secret
PORT=5000
```

---

## 📦 Folder Structure

```
civic-pulse/
├── client/            # React + JavaScript frontend
│   └── ...
├── server/            # Node + Express backend
│   └── ...
├── README.md
└── ...
```

---

## 📈 Future Enhancements

* 📱 Mobile responsive design (PWA)
* 📥 Email notifications on status change
* 🗂️ Complaint categorization by region/city
* 🌐 Multi-language support
* 📌 Role-based multi-admin panel



---

## 📄 License

This project is licensed under the **MIT License**. Feel free to use, modify, and distribute it as needed.
