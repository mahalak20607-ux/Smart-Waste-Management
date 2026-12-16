<img width="467" height="578" alt="Screenshot 2026-12-16 213227" src="https://github.com/user-attachments/assets/093b16a5-2d69-4831-8a17-b0aace52d4c9" />
<img width="1796" height="875" alt="Screenshot 2026-12-16 213254" src="https://github.com/user-attachments/assets/fc8340a9-8b3d-4ba5-85a4-6b8126d3d57c" />
<img width="1776" height="670" alt="Screenshot 2026-12-16 213310" src="https://github.com/user-attachments/assets/d1609537-168b-48e2-9ea1-6a3c1583e625" />
<img width="1812" height="666" alt="Screenshot 2026-12-16 213321" src="https://github.com/user-attachments/assets/98117ee5-4949-4a74-a346-3485584f7a7a" />
<img width="1815" height="757" alt="Screenshot 2026-12-16 213406" src="https://github.com/user-attachments/assets/deddfdd3-4d2a-4e87-b43a-dde1cbfb6821" />


# Smart Waste Management System

A MERN Stack web application that allows citizens to report garbage-filled areas and helps administrators manage waste collection requests efficiently.

## Project Overview

The Smart Waste Management System provides a simple platform for reporting waste problems and monitoring collection progress.

Users can register, log in, submit waste reports, and track their submitted requests. Administrators can view all reports and update their collection status.

## Features

### User
- User registration and login
- Secure JWT-based authentication
- Submit garbage and waste reports
- View personal waste reports
- Track report status

### Admin
- Admin login
- View all waste reports
- Manage waste collection requests
- Update report status

### Security
- Password hashing using bcryptjs
- JWT authentication
- Role-based access control
- Protected API routes

## Technologies Used

**Frontend**
- React.js
- Vite
- CSS
## 🌐 Live Deployment

- **Frontend (Vercel):** https://smart-waste-management-nine-pearl.vercel.app/
- 
- **Backend (Render):** https://smart-waste-management-qfk1.onrender.com

**Backend**
- Node.js
- Express.js

**Database**
- MongoDB Atlas
- Mongoose

**Tools**
- Visual Studio Code
- Git and GitHub
- Postman

## Project Structure

```text
Smart-Waste-Management-System/
│
├── client/
│   ├── public/
│   └── src/
│       ├── components/
│       ├── pages/
│       ├── api.js
│       ├── App.jsx
│       └── main.jsx
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── .env.example
│
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/mahalak20607-ux/Smart-Waste-Management.git
cd Smart-Waste-Management
```

### 2. Backend Setup

```bash
cd server
npm install
```

Create a `.env` file inside the server folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

Start the backend:

```bash
npm run dev
```

Backend URL: `http://localhost:5000`

### 3. Frontend Setup

Open another terminal:

```bash
cd client
npm install
npm run dev
```

Frontend URL: `http://localhost:5173`

## Environment Variables

| Variable | Description |
|---|---|
| PORT | Backend server port |
| MONGO_URI | MongoDB connection string |
| JWT_SECRET | Secret key for JWT authentication |
| VITE_API_URL | Frontend API base URL (for deployment) |

Never upload actual environment variable values or passwords to GitHub.

## API Endpoints

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a user |
| POST | `/api/auth/login` | Login |

### Waste Reports

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/reports/` | Submit a waste report |
| GET | `/api/reports/my-reports` | View personal reports |
| GET | `/api/reports/` | View all reports (Admin) |
| PUT | `/api/reports/:id/status` | Update report status (Admin) |

Protected endpoints require a valid JWT access token.

## Waste Report Status

- Reported
- In Progress
- Collected

## Testing

The backend API was tested using Postman.

Tested operations:
- User registration and login
- Waste report creation
- Viewing personal reports
- Admin viewing all reports
- Updating waste report status

## Screenshots

Add your project screenshots in a `screenshots/` folder:

1. Login Page
2. User Dashboard
3. Report Garbage Page
4. My Reports Page
5. Admin Dashboard

## AI Usage

AI tools were used as learning and development assistance.

**Sample prompts:**
- Help me create a MERN stack project structure.
- Explain JWT authentication and role-based access control.
- Help me connect React frontend with Express backend.
- Help me debug MongoDB connection errors.

**Changes and corrections made:**
- Corrected API connection configuration.
- Fixed frontend and backend integration issues.
- Implemented protected routes and role-based access.
- Tested API operations using Postman.

All generated code was reviewed, tested, and adjusted during development.

## Future Enhancements

- Improve dashboard reporting and analytics.
- Add additional waste collection management features.
- Improve deployment and application performance.

## Author

**Mahalakshmi S**

B.E. Computer Science and Engineering

GitHub: https://github.com/mahalak20607-ux

---

**Project:** Smart Waste Management System  
**Stack:** MERN (MongoDB, Express.js, React.js, Node.js)
