# Together - React Authentication App

A modern React application built with Vite that provides user authentication features including login, logout, and registration.

## Features

- ✅ User Registration
- ✅ User Login
- ✅ User Logout
- ✅ Protected Routes
- ✅ Session Management (LocalStorage)
- ✅ Modern UI with Gradient Design
- ✅ Responsive Layout

## Tech Stack

- **React 18** - UI library
- **React Router DOM** - Routing
- **Vite** - Build tool and dev server
- **Context API** - State management
- **CSS3** - Styling with modern gradients

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:5173`

**Note**: Make sure your Node.js API server is running on `http://localhost:3000` for authentication to work.

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
together/
├── src/
│   ├── components/
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   ├── Dashboard.jsx
│   │   ├── ProtectedRoute.jsx
│   │   ├── Auth.css
│   │   └── Dashboard.css
│   ├── contexts/
│   │   └── AuthContext.jsx
│   ├── config/
│   │   └── api.js
│   ├── App.jsx
│   ├── App.css
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## Usage

### Registration
1. Navigate to `/register`
2. Fill in your name, email, and password
3. Click "Sign Up" to create your account
4. You will be automatically logged in after registration

### Login
1. Navigate to `/login`
2. Enter your email and password
3. Click "Sign In" to access your dashboard

### Logout
1. Click the "Logout" button in the dashboard
2. You will be redirected to the login page

## Authentication

The app is configured to connect to a Node.js backend API for authentication.

### API Configuration

- **Login API**: `POST http://localhost:3000/auth/login`
  - Parameters: `{ user: string, pass: string }`
  - The `user` parameter can be an email or username
  - Returns: User data and optional authentication token

- **Register API**: `POST http://localhost:3000/auth/register`
  - Parameters: `{ name: string, email: string, password: string }`
  - Returns: User data and optional authentication token

- **Logout API**: `POST http://localhost:3000/auth/logout` (optional)
  - Requires: Authorization token in header

### API Configuration File

The API endpoints are configured in `src/config/api.js`. You can modify the `API_BASE_URL` if your backend runs on a different port or domain.

### Development Server

- **Frontend**: Runs on `http://localhost:5173` (Vite dev server)
- **Backend API**: Should run on `http://localhost:3000`

The frontend dev server port was changed to 5173 to avoid conflict with the API server on port 3000.

## Notes

- The app stores authentication tokens in localStorage
- Session data persists across browser refreshes
- Protected routes redirect to login if user is not authenticated
- Make sure your Node.js API server is running on port 3000 before testing login/register
- CORS must be enabled on your backend API to allow requests from the frontend

## License

MIT

