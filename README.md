

# Mini-CRM Backend

Welcome to the Mini-CRM Backend, the server-side application that powers the Mini-CRM system. This backend is built with Node.js and Express to handle client management, admin authentication, and email communication. It connects seamlessly with the frontend and provides a robust API for managing data.

---

## Table of Contents
- Overview
- Features
- Tech Stack
- Getting Started
  - Prerequisites
  - Installation
  - Running the Server
- Folder Structure
- Environment Variables
- API Endpoints
- Future Enhancements
- Contributing
- License

---

#Overvi

The backend of Mini-CRM is a RESTful API built witNode. and **Expre. It useMongo as the database to store client and admin data. The backend handles key functionalities such as:
- Admin authentication and route protection.
- Managing client bookings and inquiries.
- Sending emails for communication.

This backend is designed to be modular, scalable, and easy to integrate with the frontend.

---

## Features

### Admin Authentication
- Secure login for administrators.
- Protected routes to ensure only authorized users can access admin features.

### Client Management
- Fetch all client bookings and inquiries.
- Update booking statuses (e.g., Booked, Rejected, Completed).

### Email Functionality
- Send emails for client inquiries and notifications.

### Database Integration
- Uses MongoDB to store and manage data.
- Mongoose models for structured and efficient database operations.

### Error Handling
- Centralized error handling for better debugging and reliability.

---

## Tech Stack

### Backend
- Node.js: JavaScript runtime for building server-side applications.
- Express: Web framework for creating RESTful APIs.
- MongoDB: NoSQL database for storing data.
- Mongoose: ODM library for MongoDB.

### Other Tools
- dotenv: For managing environment variables.
- Nodemailer: For sending emails.
- bcrypt: For hashing passwords.
- JWT (JSON Web Tokens): For secure authentication.

---

## Getting Started

Follow these steps to set up and run the backend locally.

### Prerequisites
Make sure you have the following installed:
- **Node.js** (v16 or higher)
- **npm** (Node Package Manager) or **yarn**
- **MongoDB** (local or cloud-based, e.g., MongoDB Atlas)

### Installation
1. Clone the repository:
   ```bash
   git clone https://github.com/your-username/miniCrm-backend.git
   ```
2. Navigate to the project directory:
   ```bash
   cd miniCrm-backend
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
  

### Running the Server
1. Create a `.env` file in the root directory and configure the environment variables (see Environment Variables below).  
2. Start the development server:
   ```bash
   npm run start
   ```
  
3. The server will start on:
   ```
   http://localhost:5000
   ```

---

## Folder Structure

Here’s an overview of the key folders and files:

```
backend/
├── config/               # Configuration files (e.g., database connection)
│   └── db.js             # MongoDB connection setup
├── controllers/          # Request handlers (eg., admin, client, email)
│   ├── adminAuthController.js
│   ├── clientController.js
│   └── emailController.js
├── middleware/           # Middleware (e.g., authentication)
│   └── adminAuth.js
├── models/               # Mongoose models (e.g., Admin, Client)
│   ├── Admin.js
│   └── Client.js
├── routes/               # API routes
│   ├── adminAuthRoutes.js
│   ├── clientRoutes.js
│   └── emailRoutes.js
├── utils/                # Utility functions (e.g., email handling)
│   └── email.js
├── .env                  # Environment variables (not included in version control)
├── server.js             # Entry point for the application
└── package.json          # Project metadata and dependencies
```


## API Endpoints

Here’s a summary of the key API endpoints:

### Admin Authentication
- `POST /api/admin/login`: Authenticate an admin and return a JWT.

### Client Management
- `GET /api/clients`: Fetch all client bookings.
- `PUT /api/clients/:id`: Update the status of a client booking.

### Email
- `POST /api/sendEmail`: Send an email to a client.

---

## Future Enhancements

Here are some planned improvements for the backend:
- Role-Based Access Control: Add roles for different types of users (e.g., super admin, regular admin).
- Testing: Add unit and integration tests using Jest or Mocha.


---

## Contributing

Contributions are welcome! If you’d like to improve this project, please follow these steps:
1. Fork the repository.
2. Create a new branch:
   ```bash
   git checkout -b feature-name
   ```
3. Make your changes and commit them:
   ```bash
   git commit -m "Add feature-name"
   ```
4. Push to your branch:
   ```bash
   git push origin feature-name
   ```
5. Open a pull request.

---

## License

This project is licensed under the MIT License. You are free to use, modify, and distribute this project as long as proper credit is given.

---

Thank you for checking out the Mini-CRM Backend! If you have any questions or feedback, feel free to reach out. 🚀

--- 

