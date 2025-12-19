# 4. METHODOLOGY

The SQL version of the Movie Ticket Booking System was developed using a systematic approach to analyze requirements, design a relational schema, implement tables, and test core operations. The methodology followed these steps:

## 1. Requirement Analysis

The first step was to identify the key processes in a movie theater booking system, such as:

• maintaining movie catalog and information,

• storing user account information and authentication,

• managing theater screens and their capacities,

• scheduling movie shows with timing and pricing,

• processing ticket bookings and transactions.

This analysis formed the basis for defining all essential data entities.

## 2. Conceptual Design (ER Diagram)

An Entity–Relationship (ER) diagram was created to represent:

• entities such as users, movies, screens, shows, and bookings,

• relationships between them (e.g., one movie → many shows, one show → many bookings, one user → many bookings),

• cardinalities and foreign key connections.

This diagram served as the blueprint for the database structure.

## 3. Logical Schema Design

The ER model was translated into a relational schema. This involved:

• creating normalized tables (1NF, 2NF, 3NF),

• defining primary keys, foreign keys, unique constraints (e.g., user email),

• choosing appropriate data types for each field,

• establishing relationships using referential integrity constraints.

## 4. Implementation in MySQL

The database schema was created using SQL commands such as:

• CREATE TABLE statements,

• FOREIGN KEY constraints for referential integrity,

• constraints for data integrity (UNIQUE, NOT NULL, DEFAULT values),

• CASCADE operations for maintaining data consistency.

Sample datasets were inserted to test each table's structure and relationships.

## 5. Backend API Development

To enable frontend interaction, a RESTful API was developed using Node.js and Express.js:

• database connection configuration with connection pooling,

• controller functions for business logic (CRUD operations),

• route handlers for API endpoints,

• error handling and validation,

• parameterized queries to prevent SQL injection.

These API endpoints provided the interface between the frontend and database.

## 6. Frontend Development

A React.js application was built to provide user interface:

• component-based architecture for reusability,

• React Router for client-side navigation,

• API integration using Axios for data fetching,

• role-based access control for customers and administrators,

• responsive design using TailwindCSS.

The frontend interacts with the backend API to perform all operations.

## 7. Query Development

To demonstrate functionality, essential SQL queries were written for:

• listing available movies,

• retrieving movie details with showtimes,

• filtering shows by movie,

• inserting bookings with automatic price calculation,

• joining multiple tables (e.g., bookings + shows + movies + screens + users),

• updating show schedules and movie information.

These queries verified correct schema design and real-world applicability.

## 8. Testing & Validation

The database and application were tested to ensure:

• foreign key constraints prevented invalid data,

• updates reflected correctly across related tables,

• queries returned accurate results,

• transactions behaved correctly for operations like bookings,

• API endpoints functioned properly,

• frontend-backend integration worked seamlessly,

• role-based access control was enforced correctly.

This step confirmed the correctness and reliability of the SQL model and the complete application.
