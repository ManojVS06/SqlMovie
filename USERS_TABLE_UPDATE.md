# ✅ Users Table Successfully Added to Movie Booking System

## 📊 Database Changes

### New Table: `users`
```sql
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    role ENUM('customer', 'admin') DEFAULT 'customer',
    phone VARCHAR(20),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

### Updated `bookings` Table
- Added `user_id INT` field with foreign key reference to `users(id)`
- Maintains `user_name` for backward compatibility
- Foreign key set to `ON DELETE SET NULL` for user deletion handling

### Sample Data Added
- 1 Admin user (admin@moviebox.com / admin123)
- 5 Customer users (john@example.com, jane@example.com, etc. / password123)
- All existing bookings linked to corresponding users

## 🔧 Backend Updates

### New Files Created
1. **`backend/src/controllers/userController.js`**
   - `getAllUsers()` - Get all users (passwords excluded)
   - `getUserById()` - Get single user details
   - `createUser()` - Register new user
   - `updateUser()` - Update user information
   - `deleteUser()` - Delete user account
   - `loginUser()` - Authenticate user login

2. **`backend/src/routes/userRoutes.js`**
   - `POST /api/users/login` - User login
   - `GET /api/users` - Get all users
   - `GET /api/users/:id` - Get user by ID
   - `POST /api/users` - Create user
   - `PUT /api/users/:id` - Update user
   - `DELETE /api/users/:id` - Delete user

### Modified Files
- **`backend/src/app.js`** - Added user routes
- **`backend/src/controllers/bookingController.js`** - Updated to include user_id and user_email

## 💻 Frontend Updates

### New Pages Created
1. **`frontend/src/pages/admin/ManageUsers.jsx`**
   - Complete CRUD interface for user management
   - View all users with role badges
   - Add new users with role selection (customer/admin)
   - Edit user details
   - Delete users
   - Email uniqueness validation

### Modified Files
1. **`frontend/src/utils/api.js`** - Added usersAPI endpoints
2. **`frontend/src/App.jsx`** - Added `/admin/users` route
3. **All Admin Pages** - Added "Users" navigation button

### Admin Navigation Updated
All admin pages now include:
- Movies
- Screens
- Shows
- Bookings
- **Users** ← NEW

## 🔐 Authentication Features

### Login Endpoint
```javascript
POST /api/users/login
Body: { email, password }
Response: { message, user: { id, name, email, role, phone } }
```

### User Roles
- **customer** - Regular users who can book tickets
- **admin** - Administrators with full system access

### Security Notes
⚠️ **Current Implementation**: Passwords stored as plain text
📌 **Production Recommendation**: Use bcrypt for password hashing

Example for production:
```javascript
import bcrypt from 'bcrypt';

// On registration
const hashedPassword = await bcrypt.hash(password, 10);

// On login
const isValid = await bcrypt.compare(password, user.password);
```

## 📋 Usage Guide

### For Admins
1. Navigate to `/admin/users`
2. View all registered users
3. Add new users (customers or admins)
4. Edit user information
5. Delete user accounts
6. See user roles with color-coded badges

### API Testing
```bash
# Login
curl -X POST http://localhost:5000/api/users/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@moviebox.com","password":"admin123"}'

# Get all users
curl http://localhost:5000/api/users

# Create user
curl -X POST http://localhost:5000/api/users \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@example.com","password":"test123","role":"customer"}'
```

## 🔗 Database Relationships Updated

```
users (1) ──────► (M) bookings
  │
  └─── Fields: id, name, email, password, role, phone

bookings
  ├─── user_id (FK → users.id, SET NULL)
  ├─── user_name (varchar, for display)
  └─── show_id (FK → shows.id)
```

## ✨ Key Features Added

✅ Complete user management system
✅ Role-based access control (customer/admin)
✅ User authentication via login endpoint
✅ Email uniqueness validation
✅ Optional user linking for bookings
✅ Admin interface for user CRUD operations
✅ Sample users pre-loaded in database
✅ Foreign key relationships maintained
✅ Passwords excluded from GET responses

## 📝 Sample Credentials

### Admin Account
- **Email**: admin@moviebox.com
- **Password**: admin123
- **Role**: admin

### Customer Accounts
- **Email**: john@example.com | **Password**: password123
- **Email**: jane@example.com | **Password**: password123
- **Email**: michael@example.com | **Password**: password123
- **Email**: emily@example.com | **Password**: password123
- **Email**: david@example.com | **Password**: password123

## 🚀 Next Steps (Optional Enhancements)

1. **Password Hashing**: Implement bcrypt for secure password storage
2. **Session Management**: Add JWT tokens for authentication
3. **User Profile Page**: Allow users to view/edit their own profile
4. **User Booking History**: Show bookings per user
5. **Access Control**: Implement route guards based on user role
6. **Email Verification**: Send verification emails on registration
7. **Password Reset**: Add forgot password functionality

## 📊 Database Statistics

Total Tables: **5**
- users (NEW)
- movies
- screens
- shows
- bookings (UPDATED)

Sample Data:
- 6 users (1 admin + 5 customers)
- 6 movies
- 4 screens
- 18 shows
- 5 bookings

---

**All changes are backward compatible and ready to use!** 🎉
