# KanaChecker - Modern Japanese Kana Learning Application

A completely modernized web application for learning Japanese Hiragana and Katakana characters. Built with modern technologies and best practices for security, performance, and user experience.

![KanaChecker](https://img.shields.io/badge/version-2.0.0-blue)
![React](https://img.shields.io/badge/React-18-61DAFB?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript)
![Node.js](https://img.shields.io/badge/Node.js-20-339933?logo=node.js)

## ✨ What's New

This is a complete rewrite of the original PHP application with:

### 🚀 Modern Tech Stack
- **Frontend**: React 18 + TypeScript + Vite
- **Styling**: TailwindCSS for modern, responsive design
- **Backend**: Node.js + Express + TypeScript
- **Database**: MySQL with Prisma ORM
- **Authentication**: JWT tokens with bcrypt password hashing

### 🔒 Security Improvements
- ✅ Passwords hashed with bcrypt (no more plain text!)
- ✅ Prepared statements via Prisma ORM (SQL injection protection)
- ✅ JWT-based authentication
- ✅ Environment variables for sensitive data
- ✅ CORS protection
- ✅ Type-safe code with TypeScript

### 🎨 Modern UI/UX
- ✅ Beautiful, responsive design
- ✅ Smooth animations and transitions
- ✅ Intuitive user interface
- ✅ Mobile-friendly
- ✅ Real-time feedback
- ✅ Progress tracking

## 📋 Features

- **Interactive Learning**: Practice Hiragana and Katakana characters
- **Real-time Scoring**: Track your progress as you learn
- **Leaderboard**: Compete with other learners
- **Character Charts**: Complete reference for all Kana characters
- **User Profiles**: Personal dashboard with statistics
- **Responsive Design**: Works on all devices

## 🏗️ Project Structure

```
kanachecker/
├── frontend/                 # React frontend application
│   ├── src/
│   │   ├── components/      # Reusable UI components
│   │   ├── pages/           # Page components
│   │   ├── context/         # React context (Auth)
│   │   ├── services/        # API services
│   │   ├── types/           # TypeScript types
│   │   └── utils/           # Utility functions
│   ├── public/              # Static assets
│   └── package.json
├── backend/                  # Node.js backend API
│   ├── src/
│   │   ├── controllers/     # Request handlers
│   │   ├── routes/          # API routes
│   │   ├── middleware/      # Custom middleware
│   │   ├── utils/           # Utility functions
│   │   └── index.ts         # Entry point
│   ├── prisma/              # Database schema
│   └── package.json
├── json/                     # Kana character data
│   ├── hiragana.json
│   └── katakana.json
└── old-php-version/         # Original PHP code (archived)
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm
- MySQL 8.0+
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd kanachecker
   ```

2. **Set up the database**
   ```bash
   mysql -u root -p
   ```
   ```sql
   CREATE DATABASE kanachecker;
   ```

3. **Install and configure backend**
   ```bash
   cd backend
   npm install
   ```

   Create `.env` file:
   ```env
   DATABASE_URL="mysql://root:YOUR_PASSWORD@localhost:3306/kanachecker"
   JWT_SECRET="your-super-secret-jwt-key-change-this"
   PORT=3000
   NODE_ENV=development
   ```

4. **Set up Prisma and database**
   ```bash
   npx prisma generate
   npx prisma migrate dev --name init
   ```

5. **Install and configure frontend**
   ```bash
   cd ../frontend
   npm install
   ```

   Create `.env` file:
   ```env
   VITE_API_URL=http://localhost:3000/api
   ```

### Running the Application

1. **Start the backend** (in `backend/` directory):
   ```bash
   npm run dev
   ```
   Backend will run on http://localhost:3000

2. **Start the frontend** (in `frontend/` directory):
   ```bash
   npm run dev
   ```
   Frontend will run on http://localhost:5173

3. **Open your browser** and visit http://localhost:5173

## 📖 API Documentation

### Authentication Endpoints

- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile (requires auth)
- `POST /api/auth/score` - Increment user score (requires auth)

### Kana Endpoints

- `GET /api/kana/hiragana` - Get all Hiragana characters
- `GET /api/kana/katakana` - Get all Katakana characters
- `GET /api/kana/:type/random` - Get random character (hiragana or katakana)

### Leaderboard Endpoints

- `GET /api/leaderboard?limit=10` - Get top users by score

## 🛠️ Development

### Frontend Development
```bash
cd frontend
npm run dev      # Start dev server
npm run build    # Build for production
npm run preview  # Preview production build
```

### Backend Development
```bash
cd backend
npm run dev              # Start dev server with nodemon
npm run build            # Compile TypeScript
npm start                # Run compiled code
npm run prisma:studio    # Open Prisma Studio (DB GUI)
```

## 🔐 Security Features

1. **Password Security**: All passwords are hashed using bcrypt with salt rounds
2. **SQL Injection Protection**: Prisma ORM uses parameterized queries
3. **JWT Authentication**: Secure token-based authentication
4. **Environment Variables**: Sensitive data stored in .env files
5. **CORS Protection**: Configured CORS for frontend-backend communication
6. **Type Safety**: TypeScript for compile-time error catching

## 📦 Technologies Used

### Frontend
- React 18
- TypeScript 5
- Vite 5
- TailwindCSS 3
- React Router 6
- Axios
- Lucide React (icons)

### Backend
- Node.js 20
- Express 5
- TypeScript 5
- Prisma ORM
- MySQL
- bcryptjs
- jsonwebtoken
- CORS

## 🎯 Comparison: Old vs New

| Feature | Old (PHP) | New (React + Node.js) |
|---------|-----------|----------------------|
| **Password Storage** | Plain text ❌ | Bcrypt hashed ✅ |
| **SQL Injection** | Vulnerable ❌ | Protected (Prisma) ✅ |
| **Tech Stack** | PHP + MySQL | React + Node.js + MySQL ✅ |
| **UI Framework** | None | TailwindCSS ✅ |
| **Type Safety** | None | TypeScript ✅ |
| **API Structure** | Mixed PHP files | RESTful API ✅ |
| **Authentication** | Sessions | JWT tokens ✅ |
| **Code Organization** | Spaghetti ❌ | MVC pattern ✅ |
| **Responsive Design** | Basic | Modern & Mobile-first ✅ |

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📝 License

This project is licensed under the ISC License.

## 👨‍💻 Author

Modernized and rebuilt from the ground up with security and modern best practices in mind.

## 🙏 Acknowledgments

- Original PHP version for the concept and character data
- The React and Node.js communities for amazing tools and libraries
- Japanese language learning community

---

**Note**: The old PHP code has been moved to `old-php-version/` directory for reference. Please use the new React + Node.js version going forward.
