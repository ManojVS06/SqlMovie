# 3. BACKGROUND, MOTIVATION AND SCOPE

## Background

Modern movie theaters handle large amounts of information such as movie inventory, customer details, show schedules, ticket bookings, screen management, and sales records. Managing all of this manually can lead to errors, double bookings, poor visibility of available showtimes, and inefficient operations. A database-driven system provides accuracy, faster operations, and organized data management.

This project, **Movie Ticket Booking System**, focuses on designing a structured SQL database model to support the core operations of a digital movie theater. The system addresses the challenges faced by traditional theater management by providing a centralized platform for managing movies, screens, show schedules, and customer bookings through a well-designed relational database.

The transition from manual booking systems to digital platforms has become essential in the entertainment industry. Customers expect the convenience of online booking, while theater operators need efficient tools to manage their operations. This system bridges that gap by providing a comprehensive solution that handles all aspects of theater management while offering a seamless booking experience for customers.

## Motivation

The main motivation is to understand how database systems can improve real-world theater workflows. A movie theater booking system is a suitable use-case because it involves both stable relational data (movies, screens, users) and flexible, evolving data (show schedules, bookings, pricing).

The project demonstrates the practical application of database design principles, including:
- **Relational Database Design**: Understanding how to structure data with proper relationships and constraints
- **Normalization Techniques**: Learning to eliminate redundancy and ensure data integrity
- **Full-Stack Development**: Integrating database, backend API, and frontend to create a complete application
- **Real-World Problem Solving**: Addressing actual business needs in the entertainment industry

The project also serves to showcase the effectiveness of SQL databases for transactional systems where data consistency, relationships, and ACID properties are crucial. Finally, the goal is to build a simple but realistic system that mirrors the digital processes used by actual movie theaters and booking platforms.

## Scope

The project covers:

• **Designing an SQL schema using MySQL**, with proper normalization and relationship management

• **Managing core entities** such as users, movies, screens, shows, and bookings

• **Implementing CRUD operations** for all entities through a RESTful API backend

• **Building a web interface** that allows customers to browse movies, view showtimes, and book tickets

• **Providing administrative functionality** for managing movies, screens, shows, bookings, and users

• **Implementing role-based access control** to distinguish between customer and administrator privileges

The project does not focus on advanced features such as payment gateway integration, real-time seat selection with visual seat maps, email notifications, mobile applications, or advanced analytics dashboards. It is limited to building the essential database components, API endpoints, and user interface required for a functional movie ticket booking system that demonstrates core database management and web development principles.

