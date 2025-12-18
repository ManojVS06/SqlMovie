<<<<<<< HEAD
# MovieBookingSQLFinal
=======
# 🎬 Movie Ticket Booking System

A full-stack movie ticket booking application built with React, TailwindCSS, Node.js, Express, and MySQL.

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (v16 or higher) - [Download here](https://nodejs.org/)
- **MySQL** (v8 or higher) - [Download here](https://dev.mysql.com/downloads/)
- **npm** (comes with Node.js)

## 🚀 Quick Start Guide (30 Minutes)

### Step 1: Database Setup (5 minutes)

1. **Start MySQL Server**
   - Open MySQL Workbench or MySQL Command Line Client

2. **Create Database**
   ```sql
   CREATE DATABASE movie_booking;
   ```

3. **Import Schema**
   - Open the file: `database/schema.sql`
   - Execute the entire SQL file in MySQL
   - This will create all tables and insert sample data

4. **Verify Installation**
   ```sql
   USE movie_booking;
   SHOW TABLES;
   SELECT * FROM movies;
   ```

### Step 2: Backend Setup (10 minutes)

1. **Navigate to backend folder**
   ```powershell
   cd backend
   ```

2. **Install dependencies**
   ```powershell
   npm install
   ```

3. **Configure Environment Variables**
   - Open `backend/.env` file
   - Update the following values:
   ```env
   PORT=5000
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=your_mysql_password_here
   DB_NAME=movie_booking
   DB_PORT=3306
   ```

4. **Start the backend server**
   ```powershell
   npm start
   ```

   Or for development with auto-reload:
   ```powershell
   npm run dev
   ```

5. **Verify Backend is Running**
   - You should see: `✅ MySQL Database connected successfully`
   - Server will be running on: `http://localhost:5000`
   - Test API: Open `http://localhost:5000/api/health` in browser

### Step 3: Frontend Setup (10 minutes)

1. **Open a NEW terminal/PowerShell window**

2. **Navigate to frontend folder**
   ```powershell
   cd frontend
   ```

3. **Install dependencies**
   ```powershell
   npm install
   ```

4. **Start the development server**
   ```powershell
   npm run dev
   ```

5. **Access the Application**
   - Frontend will be running on: `http://localhost:3000`
   - Open this URL in your browser

### Step 4: Test the Application (5 minutes)

#### User Flow:
1. **Browse Movies** - Home page shows all available movies
2. **View Details** - Click on any movie to see details and showtimes
3. **Book Tickets** - Select a showtime, enter your name and number of seats
4. **Confirm Booking** - Complete the booking

#### Admin Flow:
1. Click **Admin** in the navbar
2. **Manage Users** - View, add, edit, or delete users with roles (customer/admin)
3. **Manage Movies** - Add, edit, or delete movies
4. **Manage Screens** - Add, edit, or delete screens
5. **Manage Shows** - Create showtimes by selecting movie, screen, date/time, and price
6. **View Bookings** - See all bookings and cancel if needed

## 📁 Project Structure

```
My_SQL_Final/
├── database/
│   └── schema.sql                 # Database schema and seed data
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── db.js             # Database connection
│   │   ├── controllers/
│   │   │   ├── movieController.js
│   │   │   ├── screenController.js
│   │   │   ├── showController.js
│   │   │   └── bookingController.js
│   │   ├── routes/
│   │   │   ├── movieRoutes.js
│   │   │   ├── screenRoutes.js
│   │   │   ├── showRoutes.js
│   │   │   └── bookingRoutes.js
│   │   ├── app.js                # Express app configuration
│   │   └── server.js             # Server entry point
│   ├── .env                      # Environment variables
│   └── package.json
│
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── Navbar.jsx
    │   │   ├── MovieCard.jsx
    │   │   ├── ShowCard.jsx
    │   │   └── BookingCard.jsx
    │   ├── pages/
    │   │   ├── Home.jsx
    │   │   ├── MovieDetails.jsx
    │   │   ├── BookTicket.jsx
    │   │   └── admin/
    │   │       ├── ManageMovies.jsx
    │   │       ├── ManageScreens.jsx
    │   │       ├── ManageShows.jsx
    │   │       ├── ManageBookings.jsx
    │   │       └── ManageUsers.jsx
    │   ├── utils/
    │   │   └── api.js            # Axios API configuration
    │   ├── App.jsx               # React Router configuration
    │   ├── main.jsx
    │   └── index.css
    ├── index.html
    ├── package.json
    ├── vite.config.js
    └── tailwind.config.js
```

## 🔌 API Endpoints

### Users
- `POST /api/users/login` - User login
- `GET /api/users` - Get all users
- `GET /api/users/:id` - Get user by ID
- `POST /api/users` - Create new user (register)
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user

### Movies
- `GET /api/movies` - Get all movies
- `GET /api/movies/:id` - Get movie by ID
- `POST /api/movies` - Create new movie
- `PUT /api/movies/:id` - Update movie
- `DELETE /api/movies/:id` - Delete movie

### Screens
- `GET /api/screens` - Get all screens
- `GET /api/screens/:id` - Get screen by ID
- `POST /api/screens` - Create new screen
- `PUT /api/screens/:id` - Update screen
- `DELETE /api/screens/:id` - Delete screen

### Shows
- `GET /api/shows` - Get all shows (with optional `?movie_id=X` filter)
- `GET /api/shows/:id` - Get show by ID
- `POST /api/shows` - Create new show
- `PUT /api/shows/:id` - Update show
- `DELETE /api/shows/:id` - Delete show

### Bookings
- `GET /api/bookings` - Get all bookings
- `GET /api/bookings/:id` - Get booking by ID
- `POST /api/bookings` - Create new booking
- `DELETE /api/bookings/:id` - Cancel booking

## 🛠 Technologies Used

### Frontend
- **React 18** - UI library
- **React Router v6** - Client-side routing
- **TailwindCSS** - Utility-first CSS framework
- **Axios** - HTTP client
- **Vite** - Build tool and dev server

### Backend
- **Node.js** - JavaScript runtime
- **Express** - Web framework
- **MySQL2** - MySQL client for Node.js
- **CORS** - Cross-origin resource sharing
- **dotenv** - Environment variable management

## 📊 Database Schema

### Tables
1. **users** - id, name, email, password, role (customer/admin), phone
2. **movies** - id, title, description, genre, duration, poster_url
3. **screens** - id, screen_name, capacity
4. **shows** - id, movie_id, screen_id, show_time, price
5. **bookings** - id, show_id, user_id, user_name, seat_count, total_amount

### Relationships
- One User → Many Bookings (optional)
- One Movie → Many Shows
- One Screen → Many Shows
- One Show → Many Bookings

## 🐛 Troubleshooting

### Backend won't start
- Check if MySQL is running
- Verify database credentials in `.env` file
- Make sure port 5000 is not in use

### Frontend won't start
- Make sure backend is running first
- Check if port 3000 is available
- Delete `node_modules` and run `npm install` again

### Database connection error
- Verify MySQL server is running
- Check username and password in `.env`
- Ensure `movie_booking` database exists

### CORS errors
- Make sure backend server is running on port 5000
- Check that CORS is enabled in backend

## 📝 Sample Data

The system comes pre-loaded with:
- 6 sample users (1 admin, 5 customers)
- 6 sample movies (Avengers, Inception, The Dark Knight, etc.)
- 4 screens with different capacities
- 18 showtimes across different dates
- 5 sample bookings

**Default Admin Login:**
- Email: `admin@moviebox.com`
- Password: `admin123`

**Sample Customer Login:**
- Email: `john@example.com`
- Password: `password123`

**Note:** In production, passwords should be properly hashed using bcrypt or similar libraries.

## 🎯 Features Implemented

✅ User authentication system with login
✅ User management with roles (customer/admin)
✅ Full CRUD operations for Users, Movies, Screens, Shows, and Bookings
✅ User-friendly movie browsing and booking flow
✅ Admin panel for managing all entities
✅ Responsive design with TailwindCSS
✅ RESTful API architecture
✅ Foreign key relationships with cascade delete
✅ Real-time price calculation
✅ Clean and minimal UI

## 🚦 Running in Production

### Build Frontend
```powershell
cd frontend
npm run build
```

### Backend Production
```powershell
cd backend
npm start
```

## 📞 Support

For any issues or questions, please check:
1. MySQL is running and accessible
2. All environment variables are correctly set
3. Both backend and frontend servers are running
4. Port 5000 (backend) and 3000 (frontend) are available

---

**Total Setup Time: ~30 minutes**

Happy Coding! 🎬🎟️
>>>>>>> 110aa39 (Initial commit)
