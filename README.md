# InspireQuote 💫

A full-stack web application that displays random inspirational quotes daily and allows users to add their own quotes. Built with React.js, Node.js, Express, SQL, and Spring Boot (optional backend).

## 🌟 Features

- **Daily Random Quote**: Get a new inspirational quote every day
- **Category Browsing**: Filter quotes by categories (Motivation, Wisdom, Success, Love, etc.)
- **Add Quotes**: Users can contribute their own favorite quotes
- **Search Functionality**: Find quotes by keyword or author
- **Responsive Design**: Beautiful UI that works on all devices
- **Toast Notifications**: User-friendly feedback for actions
- **RESTful API**: Complete CRUD operations for quotes

## 🛠️ Tech Stack

### Frontend
- **React.js** - UI framework
- **Tailwind CSS** - Styling
- **Vite** - Build tool
- **React Toastify** - Notifications

### Backend (choose one)
- **Node.js + Express** with MySQL/PostgreSQL
- **Java Spring Boot** with MySQL/PostgreSQL

## 📁 Project Structure

```
InspireQuote/
├── backend/                 # Node/Express backend
│   ├── src/
│   │   ├── config/
│   │   │   └── database.js
│   │   ├── controllers/
│   │   │   └── quoteController.js
│   │   ├── routes/
│   │   │   └── quoteRoutes.js
│   │   ├── db/
│   │   │   ├── schema.mysql.sql
│   │   │   ├── schema.postgres.sql
│   │   │   └── seed.sql
│   │   └── server.js
│   ├── package.json
│   └── .env.example
├── springboot/              # Spring Boot backend (new)
│   ├── src/
│   │   ├── main/java/com/inspirequote/
│   │   │   ├── InspireQuoteApplication.java
│   │   │   ├── config/WebConfig.java
│   │   │   ├── controller/QuoteController.java
│   │   │   ├── entity/Quote.java
│   │   │   └── repository/QuoteRepository.java
│   │   └── main/resources/application.properties
│   └── pom.xml
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── QuoteCard.jsx
│   │   │   ├── CategorySection.jsx
│   │   │   ├── AddQuoteModal.jsx
│   │   │   ├── PopularQuotes.jsx
│   │   │   └── Footer.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── .env.example
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- Java 17+
- Maven
- MySQL or PostgreSQL database

### Backend Setup (Node/Express)

1. Navigate to the backend directory:
```bash
cd backend
```
2. Install dependencies:
```bash
npm install
```
3. Create a `.env` file based on `.env.example` and configure DB.
4. Start the backend server:
```bash
npm run dev
```
API at `http://localhost:5000`.

### Backend Setup (Spring Boot)

1. Navigate to Spring Boot project:
```bash
cd springboot
```
2. Configure database via env vars (examples):
```bash
set SPRING_DATASOURCE_URL=jdbc:mysql://localhost:3306/inspirequote?useSSL=false&serverTimezone=UTC
set SPRING_DATASOURCE_USERNAME=root
set SPRING_DATASOURCE_PASSWORD=yourpassword
```
3. Run:
```bash
mvn spring-boot:run
```
API at `http://localhost:8080`.

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```
2. Install dependencies and create `.env`:
```bash
npm install
cp .env.example .env
```
3. Point to your chosen backend:
- Node: `VITE_API_URL=http://localhost:5000/api`
- Spring Boot: `VITE_API_URL=http://localhost:8080/api`

4. Start the development server:
```bash
npm run dev
```
App at `http://localhost:3000`.

## 📡 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/quote/random` | Get random quote |
| GET | `/api/quote/daily` | Get daily random quote (cached for 24h) |
| GET | `/api/quotes` | Get all quotes (supports ?category and ?search filters) |
| GET | `/api/quotes/:id` | Get a specific quote by ID |
| POST | `/api/quotes` | Create a new quote |
| PUT | `/api/quotes/:id` | Update an existing quote |
| DELETE | `/api/quotes/:id` | Delete a quote |
| GET | `/api/categories` | Get all available categories |

### Example API Requests

**Get Daily Quote:**
```bash
curl http://localhost:8080/api/quote/random
```

**Add New Quote:**
```bash
curl -X POST http://localhost:8080/api/quotes \
  -H "Content-Type: application/json" \
  -d '{
    "author": "Winston Churchill",
    "text": "Success is not final, failure is not fatal.",
    "category": "Success"
  }'
```

**Filter by Category:**
```bash
curl "http://localhost:8080/api/quotes?category=Motivation"
```

## 🎨 Design Features

- **Gradient Header**: Beautiful purple gradient navigation bar
- **Rounded Cards**: Modern card design with shadows and hover effects
- **Centered Layout**: Quote cards prominently displayed in the center
- **Smooth Transitions**: Animations and transitions throughout
- **Toast Notifications**: User feedback for quote additions
- **Responsive Grid**: Adapts to mobile, tablet, and desktop screens

## 🌐 Deployment

- Frontend: Vercel
- Node backend: Render, Railway, etc.
- Spring Boot backend: Render, Railway, Fly.io, or any JVM-friendly host

## 📝 License

This project is licensed under the MIT License.

---

Made with ❤️ and inspiration
