# Seat Booking Backend

This is the backend service for a seat booking application. It provides APIs for user signup, login, fetching seats, booking seats, and resetting seat bookings. Built with **Node.js**, **Express**, **Prisma**, and **JWT authentication**.

---

## Features

- User authentication (signup & login) with JWT  
- Fetch all seats and get reserved/available count  
- Book unreserved seats with intelligent seat allocation  
- Reset all seat bookings to unreserved  
- Validation using Zod  
- Password hashing with bcrypt  

---


## Setup

1. Clone the repository:
2. npm install
3. Add your DATABASE_URL and JWT_SECRET in your .env file
4. npx prisma migrate dev --name init
5. npm run dev

