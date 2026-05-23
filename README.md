# TaskManager React App

A modern, multi-page task management application built with React and Vite, featuring Auth0 authentication.

## Features

- **Task Management**: Add, complete, and delete tasks
- **User Authentication**: Secure login/logout with Auth0
- **User Profile**: Manage personal information and settings
- **Settings**: Customize app preferences and behavior
- **Protected Routes**: Secure access to user-specific features
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Modern UI**: Clean, professional interface with smooth animations

## Authentication Setup

This app uses Auth0 for authentication. To set up authentication:

### 1. Create Auth0 Account and Application

1. Go to [Auth0 Dashboard](https://manage.auth0.com/)
2. Create a new account or sign in
3. Create a new **Single Page Application**
4. Set the following URLs:
   - **Allowed Callback URLs**: `http://localhost:5173`
   - **Allowed Logout URLs**: `http://localhost:5173`
   - **Allowed Web Origins**: `http://localhost:5173`

### 2. Configure Environment Variables

Update the `.env` file in your project root:

```bash
VITE_AUTH0_DOMAIN=your-tenant.auth0.com
VITE_AUTH0_CLIENT_ID=your-client-id
```

Replace with your actual Auth0 domain and client ID from the dashboard.

### 3. Optional: API Access

If you need to call protected APIs, add:

```bash
VITE_AUTH0_AUDIENCE=your-api-identifier
VITE_AUTH0_SCOPE=openid profile email
```

## Project Structure

```
src/
├── components/
│   ├── Navigation.jsx    # Main navigation with auth button
│   ├── Navigation.css    # Navigation styles
│   ├── TaskManager.jsx   # Task management functionality
│   ├── TaskManager.css   # Task manager styles
│   ├── Profile.jsx       # User profile management
│   ├── Profile.css       # Profile styles
│   ├── Settings.jsx      # App settings and preferences
│   ├── Settings.css      # Settings styles
│   ├── AuthButton.jsx    # Authentication UI component
│   ├── AuthButton.css    # Auth button styles
│   └── ProtectedRoute.jsx # Route protection component
├── App.jsx               # Main app with routing
├── App.css               # Global app styles
├── index.css             # Global CSS reset and base styles
└── main.jsx              # App entry point with Auth0 provider
```

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Auth0 account

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up Auth0 (see Authentication Setup above)

4. Start the development server:
   ```bash
   npm run dev
   ```

5. Open [http://localhost:5173](http://localhost:5173) in your browser

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Authentication Flow

- **Public Access**: Tasks page is accessible without login
- **Protected Routes**: Profile and Settings require authentication
- **Login**: Click "Login" in the navigation bar
- **Logout**: Click "Logout" when authenticated
- **User Info**: Displayed in navigation when logged in

## Technologies Used

- **React 19** - Modern React with hooks and functional components
- **React Router** - Client-side routing for multi-page navigation
- **Auth0 React SDK** - Secure authentication and user management
- **Vite** - Fast build tool and development server
- **CSS3** - Modern styling with responsive design
- **ESLint** - Code linting and formatting

## Pages

### Tasks Page (/)
- View all tasks (public access)
- Add new tasks
- Mark tasks as complete/incomplete
- Delete tasks
- View completion statistics

### Profile Page (/profile) - Protected
- View and edit personal information
- Update profile picture placeholder
- Manage bio and contact details
- Requires authentication

### Settings Page (/settings) - Protected
- Theme preferences
- Notification settings
- App behavior configuration
- Language and timezone settings
- Data management options
- Requires authentication

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is open source and available under the [MIT License](LICENSE).
