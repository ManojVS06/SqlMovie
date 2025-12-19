# 8. DATABASE NORMALIZATION

Database normalization was applied during the design of the Movie Ticket Booking System to eliminate redundancy, ensure data integrity, and organize data efficiently. The relational schema was normalized up to the Third Normal Form (3NF), which is standard for most transactional systems.

## 1. First Normal Form (1NF)

A table is in 1NF when:

• all values are atomic (no lists or multiple values in one field),

• there are no repeating groups,

• each record is uniquely identifiable.

**Implementation in Movie Ticket Booking System**

• Each table has a primary key (e.g., id for all tables).

• All fields contain atomic values:

  o name, email, title, screen_name, etc. are single-valued fields.

• No table stores multiple movie genres or show times in a single column. Thus, all tables satisfy 1NF.

## 2. Second Normal Form (2NF)

A table is in 2NF when:

• it is already in 1NF,

• all non-key attributes depend on the whole primary key, not a part of it.

**Implementation in Movie Ticket Booking System**

• All tables use single-column primary keys (e.g., id for users, movies, screens, shows, bookings).

• Non-key attributes depend fully on the table's primary key:

  o In shows, show_time, price depend entirely on show id, not partially on movie_id or screen_id.

  o In bookings, seat_count, total_amount depend on booking id. Thus, no partial dependencies exist and all tables satisfy 2NF.

## 3. Third Normal Form (3NF)

A table is in 3NF when:

• it is in 2NF,

• and no non-key attribute depends on another non-key attribute (no transitive dependency).

**Implementation in Movie Ticket Booking System**

• Movie information (title, description, genre, duration) is stored in movies table, not repeated inside shows, preventing transitive dependencies.

• User contact details (email, phone) are stored only in users table, not repeated in bookings.

• Show pricing is stored in shows table, not inferred through other fields.

As a result, each table stores information about a single entity, and all relationships are handled using foreign keys, ensuring no transitive dependencies.

Therefore, the database schema satisfies 3NF.

## Benefits of Normalization in This Project

• **Reduces redundancy**: Movie details aren't repeated for every show or booking.

• **Improves data integrity**: Updates to a movie or user propagate logically via foreign keys.

• **Enhances query performance**: Smaller, well-structured tables lead to faster queries.

• **Ensures consistency**: Prevents anomalies during insert, update, or delete operations.

