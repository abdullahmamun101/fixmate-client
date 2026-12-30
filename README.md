FixMate — Smart Device & Home Appliance Repair Platform

FixMate is a full-stack repair service booking platform that connects customers with technicians. Customers can explore repair services, request repairs, track job progress, and pay securely after service completion. Technicians can manage their services and repair requests, while admins manage users, service approvals, bookings, and payments.

Live Website

Frontend: https://fixmate-client-sepia.vercel.app

Backend API: https://fixmate-server-4if8.onrender.com

Client Repository: https://github.com/abdullahmamun101/fixmate-client

Server Repository: https://github.com/abdullahmamun101/fixmate-server

Admin Credentials

Email: admin@gmail.com
Password: admin1234

Technician Credentials

Email: technician@gmail.com
Password: Technician1234

Customer Credentials

Email: customer@gmail.com
Password: Customer1234

Key Features

Role-based authentication for Customers, Technicians, and Admins using Better Auth.

Browse approved repair services with search, category filtering, and sorting.

View detailed service information and technician profiles.

Submit repair requests with preferred dates, contact information, and problem descriptions.

Track booking progress through Requested, Accepted, In Progress, and Completed statuses.

Technicians can create, update, and manage their repair services.

Technicians can accept, reject, and update their assigned repair requests.

Admin dashboard for user management, service approvals, bookings, and transactions.

Secure Stripe Checkout payment after job completion.

Stripe webhook integration for payment verification and database updates.

Customer payment history and booking management.

Profile management with ImgBB image uploads.

Responsive design for desktop, tablet, and mobile devices.

Toast notifications, loading states, and error handling.

Technology Stack

Frontend

Next.js

React

TypeScript

Tailwind CSS

Better Auth

Lucide React

Sonner

Backend

Node.js

Express.js

MongoDB

JWT

Stripe

ImgBB API

Deployment

Vercel (Frontend)

Render (Backend)

MongoDB Atlas (Database)

Environment Variables

Create `.env.local` with:

```env
NEXT_PUBLIC_API_URL=https://fixmate-server-4if8.onrender.com
NEXT_PUBLIC_BETTER_AUTH_URL=https://fixmate-client-sepia.vercel.app
```

Never commit `.env.local` or any secret values.
