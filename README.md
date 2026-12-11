> # EventHive – Project Overview

EventHive is a platform where people can find events and book tickets. Users can sign up as Attendees or Organizers.
Attendees can browse events, search for their favorite events, view event details, check available seats, and book or cancel tickets.
Organizers can also use all the features available to attendees, but they cannot book tickets for their own events. They can create, update, and delete their own events.
The system automatically keeps track of available seats. When someone books or cancels a ticket, the seat count is updated automatically.
For security, EventHive uses JWT for user authentication and bcrypt to keep passwords safe.

> ## **Key Features**

- **Authentication & Authorization:** Users can create an account and log in securely using their email and password. The system uses JWT (JSON Web Token) to verify users and control access to different features.

- **User Roles:** The platform supports two types of users: Attendees and Organizers. Each role has its own permissions. Attendees can book tickets, while Organizers can create and manage their own events.

- **Event Management:** Organizers can create new events by providing details such as the title, description, category, date, location, total seats, and ticket price. They can also update event information or delete their own events when needed.

- **Event Browsing & Search:** Users can explore all available events and view their details. They can also search for events by title or description to find the events they are interested in.

- **Ticket Booking:** Attendees can book tickets for upcoming events by selecting the number of tickets they need. Before confirming a booking, the system checks whether enough seats are available.

- **Booking Management:** Users can view their booking history and check details such as event information, the number of tickets, total price, and booking status. They can also cancel their own bookings when needed.

- **Seat Management:** The system automatically updates the available seats whenever a booking is confirmed or cancelled. This helps keep seat information accurate and prevents users from booking more tickets than available.

- **Price Calculation:** The system automatically calculates the total booking price based on the event's ticket price and the number of tickets booked. This helps users know how much they need to pay for their booking.

- **Event Ownership:** Organizers can only update or delete events they have created. They cannot make changes to events created by other organizers. This keeps event management secure and organized.

- **Data Validation & Error Handling:** The system checks user input before processing requests to prevent invalid or incorrect data. It also uses a common error-handling system to return clear and consistent error messages when something goes wrong.

> ## **Technologies Used**

- Runtime: Node.js
- Framework: Express.js 5
- Language: TypeScript
- Database: PostgreSQL
- Authentication: JWT & bcrypt
- Architecture: Modular & Layered Architecture
- Database Queries: Parameterized Raw SQL 

> ## My B8A2_EventHive Assignment Video

[Watch Video](https://drive.google.com/drive/u/0/folders/1XEPEXqOxdAUa-Iy8udV8ms_gtYSZ2UG3)