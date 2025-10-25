# InspireQuote 💫

A full-stack web application that displays random inspirational quotes daily and allows users to add their own quotes. Built with React.js, Node.js, Express, and SQL.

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

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MySQL / PostgreSQL** - Database (supports both)
- **CORS** - Cross-origin resource sharing
- **dotenv** - Environment variables

## 📁 Project Structure

```
InspireQuote/
├── backend/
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
- MySQL or PostgreSQL database
- npm or yarn package manager

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file based on `.env.example`:
```bash
cp .env.example .env
```

4. Configure your database settings in `.env`:
```env
PORT=5000
NODE_ENV=development
DB_TYPE=mysql
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=yourpassword
DB_NAME=inspirequote
```

5. Set up the database:

**For MySQL:**
```bash
mysql -u root -p < src/db/schema.mysql.sql
mysql -u root -p inspirequote < src/db/seed.sql
```

**For PostgreSQL:**
```bash
psql -U postgres -f src/db/schema.postgres.sql
psql -U postgres -d inspirequote -f src/db/seed.sql
```

6. Start the backend server:
```bash
npm run dev
```

The API will be running at `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file based on `.env.example`:
```bash
cp .env.example .env
```

4. Configure the API URL in `.env`:
```env
VITE_API_URL=http://localhost:5000/api
```

5. Start the development server:
```bash
npm run dev
```

The app will be running at `http://localhost:3000`

## 📡 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/quote/random` | Get daily random quote (cached for 24h) |
| GET | `/api/quotes` | Get all quotes (supports ?category and ?search filters) |
| GET | `/api/quotes/:id` | Get a specific quote by ID |
| POST | `/api/quotes` | Create a new quote |
| PUT | `/api/quotes/:id` | Update an existing quote |
| DELETE | `/api/quotes/:id` | Delete a quote |
| GET | `/api/categories` | Get all available categories |

### Example API Requests

**Get Daily Quote:**
```bash
curl http://localhost:5000/api/quote/random
```

**Add New Quote:**
```bash
curl -X POST http://localhost:5000/api/quotes \
  -H "Content-Type: application/json" \
  -d '{
    "author": "Winston Churchill",
    "text": "Success is not final, failure is not fatal.",
    "category": "Success"
  }'
```

**Filter by Category:**
```bash
curl http://localhost:5000/api/quotes?category=Motivation
```

## 🎨 Design Features

- **Gradient Header**: Beautiful purple gradient navigation bar
- **Rounded Cards**: Modern card design with shadows and hover effects
- **Centered Layout**: Quote cards prominently displayed in the center
- **Smooth Transitions**: Animations and transitions throughout
- **Toast Notifications**: User feedback for quote additions
- **Responsive Grid**: Adapts to mobile, tablet, and desktop screens

## 🌐 Deployment

### Frontend - Vercel

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Configure environment variables:
   - `VITE_API_URL`: Your backend API URL
4. Deploy!

### Backend - Render

1. Push your code to GitHub
2. Create a new Web Service on Render
3. Configure environment variables (DB_HOST, DB_USER, DB_PASSWORD, etc.)
4. Deploy!

### Database Options

**PlanetScale (MySQL):**
- Create a database on PlanetScale
- Copy connection string to your backend `.env`

**Supabase (PostgreSQL):**
- Create a project on Supabase
- Use the connection details in your backend `.env`

## 🤝 Contributing

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- Inspirational quotes from great thinkers throughout history
- Built with modern web technologies
- Designed for simplicity and elegance

---

Made with ❤️ and inspiration
