# 7. RELATIONAL DATABASE DESIGN

The relational database for the Movie Ticket Booking System was designed using the principles of normalization, entity identification, and referential integrity. The design ensures that all core theater operations—such as managing movies, screens, shows, bookings, and users—are stored in a consistent and structured manner.

## 1. Identification of Entities

Based on the functional requirements, the following main entities were identified:

• **Users** – Represents registered users (customers and administrators).

• **Movies** – Represents movie catalog with details.

• **Screens** – Represents theater screens/auditoriums.

• **Shows** – Represents scheduled movie shows.

• **Bookings** – Records ticket booking transactions.

These entities cover the full lifecycle of theater operations from movie management to ticket booking.

## 2. Normalization

All tables were designed to satisfy:

• **1NF**: No repeating groups; all fields atomic.

• **2NF**: Every non-key attribute fully depends on the primary key.

• **3NF**: No transitive dependencies.

This reduces redundancy and improves data consistency. Examples:

• Movie details are stored separately in movies table, preventing repetition in the shows table.

• User details are stored in users table, ensuring modular and clean relationships.

• Screen information is stored independently, allowing multiple shows per screen without data duplication.

## 3. Schema Design

Each table contains a primary key (PK), and related tables include foreign keys (FK) for establishing relationships.

**Primary Keys:**
- users: `id`
- movies: `id`
- screens: `id`
- shows: `id`
- bookings: `id`

**Foreign Keys:**
- shows: `movie_id` (FK), `screen_id` (FK)
- bookings: `show_id` (FK), `user_id` (FK)

## 4. Relationships

| Relationship | Type |
|--------------|------|
| Movie → Show | One-to-Many |
| Screen → Show | One-to-Many |
| Show → Booking | One-to-Many |
| User → Booking | One-to-Many |

Foreign keys enforce data integrity and ensure that no transaction can exist without valid references.

## 5. Implementation Rules

During implementation, the following design rules were applied:

• **Unique email** for each user to prevent duplicate accounts.

• **Not Null constraints** on essential fields such as movie title, show time, booking seat count, and total amount.

• **Default values** where applicable (e.g., user role defaults to 'customer').

• **Indexes** on foreign keys and frequently queried fields (e.g., user email, movie_id, show_time).

• **Cascading actions** configured appropriately:
  - ON DELETE CASCADE for shows when movie or screen is deleted
  - ON DELETE CASCADE for bookings when show is deleted
  - ON DELETE SET NULL for bookings when user is deleted (to preserve booking history)

