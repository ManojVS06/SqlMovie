# Content's Abstract

## Abstract

The Movie Ticket Booking System is a relational SQL database designed to manage various operations of a movie theater, including:

- Movie inventory management
- User records and authentication
- Screen and auditorium management
- Show scheduling
- Ticket bookings
- Sales and revenue tracking

The system is built with well-defined tables such as `users`, `movies`, `screens`, `shows`, and `bookings` to ensure consistent and reliable transactional data. It features a simple web interface allowing users to browse available movies, view showtimes, book tickets, and complete purchases. The relational structure is highlighted for ensuring ACID properties, accurate inventory tracking, conflict-free bookings, and dependable sales records.

The system implements proper database normalization techniques, foreign key relationships, and cascade operations to maintain data integrity. It supports role-based access control with distinct interfaces for customers and administrators, enabling efficient management of theater operations while providing a seamless booking experience for end users.

## Table Description

### 1. Users
- **Purpose**: Stores user account information and authentication details.
- **Fields**: `id`, `name`, `email`, `password`, `role`, `phone`, `created_at`, `updated_at`.

### 2. Movies
- **Purpose**: Stores movie catalog with details about each film.
- **Fields**: `id`, `title`, `description`, `genre`, `duration`, `poster_url`, `created_at`, `updated_at`.

### 3. Screens
- **Purpose**: Stores theater screen/auditorium information and capacity.
- **Fields**: `id`, `screen_name`, `capacity`, `created_at`, `updated_at`.

### 4. Shows
- **Purpose**: Manages scheduled movie shows linking movies to screens with timing and pricing.
- **Fields**: `id`, `movie_id`, `screen_id`, `show_time`, `price`, `created_at`, `updated_at`.

### 5. Bookings
- **Purpose**: Tracks ticket bookings and transactions.
- **Fields**: `id`, `show_id`, `user_id`, `user_name`, `seat_count`, `total_amount`, `created_at`.

## Frontend Overview

The Movie Ticket Booking System frontend is a structured, role-based portal built with React.js and TailwindCSS.

**For Customers:**
- Allows viewing all available movies with detailed information
- Enables browsing showtimes for selected movies
- Provides ticket booking functionality with seat selection
- Displays booking confirmations and history
- Offers user dashboard for managing personal bookings

**For Administrators:**
- Enables managing movie catalog (add, edit, delete movies)
- Allows managing theater screens and their capacities
- Provides show schedule management (create, update, delete showtimes)
- Enables monitoring and managing all bookings
- Allows user account management with role assignment
- Provides comprehensive dashboard for system oversight

The frontend is designed to interact efficiently with the SQL backend to ensure real-time availability, consistent data tracking, and seamless user experience across all operations.
