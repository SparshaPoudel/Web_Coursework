# PSR Makeovers - Frontend

A modern, responsive React application for PSR Makeovers beauty parlour. Built with React, Vite, Tailwind CSS, and connected to a Node.js backend.

## Features

- **Modern UI/UX**: Clean, professional design with Tailwind CSS
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile
- **Authentication**: JWT-based authentication with role-based access
- **Service Management**: Browse and book beauty services
- **Booking System**: Complete appointment booking and management
- **Admin Panel**: Full admin interface for managing services and bookings
- **Real-time Updates**: Live status updates and notifications

## Pages

### Public Pages
- **Home**: Landing page with hero section and service preview
- **Services**: Browse all available beauty services
- **About**: Information about the parlour and team
- **Contact**: Contact information and form
- **Login**: User authentication
- **Register**: New user registration

### Protected Pages (User)
- **Book Appointment**: Schedule new appointments
- **My Bookings**: View and manage personal bookings
- **Profile**: Update personal information

### Protected Pages (Admin)
- **Admin Dashboard**: Manage services and bookings
  - Services Management: Add, edit, delete services
  - Bookings Management: View all bookings and update status

## Technology Stack

- **React 19**: Modern React with hooks
- **Vite**: Fast build tool and development server
- **Tailwind CSS**: Utility-first CSS framework
- **React Router DOM**: Client-side routing
- **Axios**: HTTP client for API communication
- **Context API**: State management for authentication

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Backend server running (see backend README)

### Installation

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and visit `http://localhost:5173`

### Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Project Structure

```
src/
├── components/          # Reusable React components
│   ├── Navbar.jsx      # Main navigation bar
│   └── ProtectedRoute.jsx # Route protection component
├── contexts/           # React contexts
│   └── AuthContext.jsx # Authentication state management
├── pages/              # Page components
│   ├── Home.jsx        # Landing page
│   ├── Services.jsx    # Services listing
│   ├── About.jsx       # About page
│   ├── Contact.jsx     # Contact page
│   ├── Login.jsx       # Login form
│   ├── Register.jsx    # Registration form
│   ├── BookAppointment.jsx # Booking form
│   ├── MyBookings.jsx  # User bookings
│   ├── Profile.jsx     # User profile
│   └── Admin.jsx       # Admin dashboard
├── api.js              # Axios configuration
├── App.jsx             # Main app component
├── App.css             # Global styles
├── index.css           # Tailwind CSS imports
└── main.jsx            # App entry point
```

## API Integration

The frontend communicates with the backend through the `api.js` file, which configures Axios with:

- Base URL: `http://localhost:5000/api`
- JWT token authentication
- Automatic token refresh
- Error handling

### Key API Endpoints Used

- **Authentication**: `/auth/login`, `/auth/register`
- **Services**: `/services` (GET, POST, PUT, DELETE)
- **Bookings**: `/bookings` (GET, POST, PUT)
- **Users**: `/users/profile` (GET, PUT)

## Authentication Flow

1. **Login/Register**: Users authenticate through forms
2. **Token Storage**: JWT tokens stored in localStorage
3. **Protected Routes**: Routes check authentication status
4. **Auto-logout**: Tokens expire automatically
5. **Role-based Access**: Admin routes require admin privileges

## Styling

The application uses Tailwind CSS for styling with:

- **Custom Components**: Reusable styled components
- **Responsive Design**: Mobile-first approach
- **Dark Mode Ready**: CSS variables for theming
- **Accessibility**: Proper focus states and ARIA labels

## State Management

- **AuthContext**: Manages user authentication state
- **Local State**: Component-level state with useState
- **Form State**: Controlled components for forms
- **Loading States**: Loading indicators for better UX

## Error Handling

- **API Errors**: Centralized error handling in Axios interceptors
- **Form Validation**: Client-side validation with error messages
- **Network Errors**: Graceful fallbacks and retry mechanisms
- **User Feedback**: Toast notifications and error messages

## Performance Optimizations

- **Code Splitting**: React Router lazy loading
- **Image Optimization**: Responsive images and lazy loading
- **Bundle Optimization**: Vite build optimizations
- **Caching**: Browser caching for static assets

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Development

### Available Scripts

- `npm run dev`: Start development server
- `npm run build`: Build for production
- `npm run preview`: Preview production build
- `npm run lint`: Run ESLint

### Code Style

- ESLint configuration for React
- Prettier formatting
- Consistent naming conventions
- Component documentation

## Deployment

The frontend can be deployed to any static hosting service:

1. Build the project: `npm run build`
2. Upload the `dist` folder to your hosting service
3. Configure your hosting service to serve the React app

### Environment Variables

Create a `.env` file in the frontend directory:

```env
VITE_API_URL=http://localhost:5000/api
```

## Contributing

1. Follow the existing code style
2. Add proper error handling
3. Test on multiple devices
4. Update documentation as needed

## Support

For issues and questions:

1. Check the backend is running
2. Verify API endpoints are accessible
3. Check browser console for errors
4. Ensure all dependencies are installed

## License

This project is part of the PSR Makeovers beauty parlour website.
