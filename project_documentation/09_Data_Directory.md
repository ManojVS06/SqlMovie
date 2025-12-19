# 9. DATA DIRECTORY

The Movie Ticket Booking System uses a relational MySQL database consisting of multiple tables to manage movies, screens, shows, bookings, and users. The data directory below provides an overview of each table and the information it stores.

## 1. Users

Stores user account information including authentication details and roles.

| Field | Description |
|-------|-------------|
| id (PK) | Unique identifier for each user |
| name | User's full name |
| email | Email address (unique) |
| password | Encrypted password for authentication |
| role | User role: customer / admin |
| phone | Contact phone number |
| created_at | Account creation timestamp |
| updated_at | Last update timestamp |

## 2. Movies

Stores movie catalog with details about each film.

| Field | Description |
|-------|-------------|
| id (PK) | Unique identifier for each movie |
| title | Movie title |
| description | Movie synopsis or description |
| genre | Movie genre/category |
| duration | Movie length in minutes |
| poster_url | URL to movie poster image |
| created_at | Record creation timestamp |
| updated_at | Last update timestamp |

## 3. Screens

Stores theater screen/auditorium information.

| Field | Description |
|-------|-------------|
| id (PK) | Unique identifier for each screen |
| screen_name | Name of the screen (e.g., "Screen 1 - IMAX") |
| capacity | Total number of seats in the screen |
| created_at | Record creation timestamp |
| updated_at | Last update timestamp |

## 4. Shows

Stores scheduled movie shows linking movies to screens.

| Field | Description |
|-------|-------------|
| id (PK) | Unique identifier for each show |
| movie_id (FK) | Links to movies table |
| screen_id (FK) | Links to screens table |
| show_time | Date and time of the show |
| price | Ticket price for this show |
| created_at | Record creation timestamp |
| updated_at | Last update timestamp |

## 5. Bookings

Stores ticket booking transactions made by users.

| Field | Description |
|-------|-------------|
| id (PK) | Unique identifier for each booking |
| show_id (FK) | Links to shows table |
| user_id (FK) | Links to users table (nullable) |
| user_name | Name of the person making the booking |
| seat_count | Number of seats booked |
| total_amount | Total price for the booking |
| created_at | Booking creation timestamp |

