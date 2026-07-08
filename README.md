# 💰 FinRelief AI – AI Powered Debt Relief & Financial Recovery Platform

## 📌 Project Overview

FinRelief AI is an intelligent financial recovery platform that helps borrowers manage loans, analyze financial health, predict settlement opportunities, and generate AI-powered negotiation letters.

The platform simplifies debt management by combining financial analytics with AI-assisted recommendations to help users make better financial decisions.

---

## 🚀 Features

- 🔐 Secure User Authentication (JWT)
- 💳 Loan Management
- 📊 Financial Health Analysis
- 💰 Settlement Prediction Engine
- 🤖 AI Negotiation Letter Generator
- 📜 Borrower History Tracking
- 🛡 Know Your Rights Section
- 📈 Dashboard Analytics
- 🔒 Protected Routes
- ⚡ REST APIs using FastAPI
- 🎨 Responsive React Frontend

---

## 🛠 Tech Stack

### Frontend

- React.js
- Vite
- Axios
- React Router
- Chart.js
- CSS3

### Backend

- FastAPI
- Python
- SQLAlchemy
- SQLite
- JWT Authentication
- Pydantic

### AI

- Rule-Based AI Negotiation Engine
- Gemini AI Ready (Fallback Supported)

---

## 📂 Project Structure

```
FinRelief-AI
│
├── backend
│   ├── app
│   │   ├── models
│   │   ├── routers
│   │   ├── schemas
│   │   ├── services
│   │   ├── utils
│   │   ├── database.py
│   │   └── main.py
│   ├── requirements.txt
│   └── .env
│
├── frontend
│   ├── src
│   │   ├── api
│   │   ├── components
│   │   ├── layouts
│   │   ├── pages
│   │   ├── styles
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── .env
│
└── README.md
```

---

## ⚙ Installation

### Clone Repository

```bash
git clone https://github.com/YOUR_USERNAME/FinRelief-AI.git
```

### Backend

```bash
cd backend

python -m venv venv

venv\Scripts\activate

pip install -r requirements.txt

uvicorn app.main:app --reload
```

Backend runs at:

```
http://127.0.0.1:8000
```

---

### Frontend

```bash
cd frontend

npm install

npm run dev
```

Frontend runs at

```
http://localhost:5173
```

---

## 📊 Application Modules

### Authentication

- Register
- Login
- JWT Authentication

### Dashboard

- Monthly Income
- Expenses
- Surplus
- Outstanding Loan
- Financial Charts

### Loan Management

- Add Loan
- View Loans
- Delete Loan

### Financial Health

- EMI Ratio
- Debt Ratio
- Monthly Surplus
- Stress Level

### Settlement Predictor

- Settlement Percentage
- Settlement Amount
- Risk Level

### AI Negotiation

- AI Strategy
- Negotiation Letter
- Rule-Based Fallback

### History

- Settlement History
- Negotiation History

### Know Your Rights

- Borrower Rights Information

---

## 📷 Screenshots

Add screenshots here after uploading them.

- Login Page
- Dashboard
- Financial Health
- Loan Management
- Settlement Prediction
- AI Negotiation
- History

---

## 🔒 Security Features

- JWT Authentication
- Password Hashing
- Protected APIs
- Axios Token Interceptor
- Session Expiry
- Error Handling

---

## 🚀 Future Enhancements

- Gemini AI Integration
- Loan EMI Calculator
- Email Notifications
- PDF Report Generation
- Cloud Deployment
- Admin Dashboard
- Multi-language Support

---

## 👨‍💻 Author

**Guna Shekar**

B.Tech – CSE (AI & ML)

---

## 📜 License

This project is developed for educational and internship purposes.