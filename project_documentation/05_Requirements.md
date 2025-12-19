# 5. REQUIREMENTS

The Movie Ticket Booking System was designed with specific functional and non-functional requirements to ensure proper management of theater operations. The requirements are divided below:

## 1. Functional Requirements

### 1.1 User Management

• The system must store user account details such as name, email, password, role, and phone number.

• It should support two user roles: customer and admin.

• Users should be able to register, login, and manage their accounts.

• Administrators should be able to view, insert, update, and delete user records.

• The system must prevent duplicate email addresses during registration.

### 1.2 Movie Management

• The system must store movie details such as title, description, genre, duration, and poster URL.

• Administrators should be able to view, insert, update, and delete movie records.

• Customers should be able to view all available movies and their details.

• The system should support pagination for large movie catalogs.

### 1.3 Screen Management

• The system must store screen/auditorium information including screen name and capacity.

• Administrators should be able to view, insert, update, and delete screen records.

• Each screen must have a defined seating capacity.

### 1.4 Show Management

• The system must allow scheduling movie shows by linking movies to screens.

• Each show must include show time, date, and pricing information.

• Administrators should be able to create, update, and delete show schedules.

• Customers should be able to view available shows for selected movies.

• The system should filter shows by movie ID.

### 1.5 Booking Management

• The system must record every ticket booking made by a customer.

• Each booking must be linked to a specific show and optionally to a user.

• The system must calculate total amount based on show price and seat count.

• Bookings must store user name, seat count, and total amount.

• Administrators should be able to view all bookings and cancel them if needed.

• Customers should receive booking confirmation after successful booking.

### 1.6 Relational Integrity

• Foreign key relationships must ensure consistency between:

  o movies ↔ shows

  o screens ↔ shows

  o shows ↔ bookings

  o users ↔ bookings

• Cascade delete operations must maintain referential integrity when parent records are deleted.

• The system must prevent orphaned records through proper foreign key constraints.

## 2. Non-Functional Requirements

### 2.1 Data Integrity

• The system should enforce constraints such as primary keys, foreign keys, and unique email values.

• NOT NULL constraints must be applied to essential fields.

• Default values should be set for appropriate fields (e.g., user role defaults to 'customer').

• Timestamps should automatically track record creation and updates.

### 2.2 Reliability

• The database must support ACID properties for operations like bookings and show management.

• Transaction management must ensure data consistency during booking operations.

• Error handling must prevent data corruption and provide meaningful error messages.

• The system must handle database connection failures gracefully.

### 2.3 Performance

• Queries should execute efficiently using indexes on frequently queried fields such as:

  o user email

  o movie_id

  o screen_id

  o show_time

  o booking creation dates

• Connection pooling should be implemented for optimal database performance.

• API endpoints should respond within 2 seconds under normal load.

• Frontend pages should load within 3 seconds.

### 2.4 Usability

• The schema must be simple and intuitive for developers or admins to interact with.

• Tables should be logically organized and well-normalized.

• The user interface should be intuitive and easy to navigate.

• The system should provide clear error messages and user feedback.

• The interface should be responsive and work on different screen sizes.

### 2.5 Scalability

• The database should be able to store and handle an increasing number of movies, shows, and bookings without performance degradation.

• The system architecture should support future enhancements and additional features.

• Database design should accommodate growth in data volume.

• API design should support concurrent requests efficiently.

### 2.6 Security

• Sensitive fields (email, password) should maintain uniqueness and validity.

• The database should prevent unauthorized or inconsistent updates through foreign key constraints.

• User inputs must be validated on the server-side to prevent SQL injection.

• Parameterized queries must be used for all database operations.

• Environment variables should be used for sensitive configuration data.

• Role-based access control must be enforced at both frontend and backend levels.

## 3. System Requirements

### 3.1 Software Requirements

• **Node.js**: Version 16 or higher (for backend server)

• **MySQL**: Version 8.0 or higher (for database)

• **npm**: Node Package Manager (comes with Node.js)

• **Web Browser**: Modern browser (Chrome, Firefox, Edge, Safari) with JavaScript enabled

• **Code Editor**: VS Code, Cursor, or similar (for development)

• **Database Management Tool**: MySQL Workbench or similar (optional, for database management)

### 3.2 Hardware Requirements

• **Minimum RAM**: 4GB

• **Free Disk Space**: 500MB for application and dependencies

• **Processor**: Any modern processor capable of running Node.js and MySQL

• **Internet Connection**: Stable connection required for package installation and API communication

### 3.3 Development Environment

• **Operating System**: Windows, macOS, or Linux

• **Git**: For version control (optional)

• **Terminal/Command Line**: For running npm commands and server operations

