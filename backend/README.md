# PSR Makeovers Backend API

A complete backend API for the PSR Makeovers beauty parlour booking system.

## 🚀 Features

- **Authentication**: JWT-based user authentication with bcrypt password hashing
- **User Management**: Registration, login, profile management
- **Service Management**: CRUD operations for beauty services with image upload
- **Booking System**: Appointment booking with conflict detection
- **Admin Panel**: Admin-only routes for managing services and bookings
- **Image Upload**: Multer-based image upload for service images
- **Database**: MySQL with Sequelize ORM

## 📋 Prerequisites

- Node.js (v14 or higher)
- MySQL (v8.0 or higher)
- npm or yarn

## 🛠️ Installation

1. **Clone the repository and navigate to backend:**
   ```bash
   cd backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Environment Setup:**
   Create a `.env` file in the backend directory with:
   ```env
   # Database Configuration
   DB_HOST=localhost
   DB_NAME=psr_makeovers
   DB_USER=root
   DB_PASS=your_mysql_password_here

   # Server Configuration
   PORT=5000
   NODE_ENV=development

   # JWT Configuration
   JWT_SECRET=psr_makeovers_jwt_secret_key_2024

   # File Upload Configuration
   MAX_FILE_SIZE=5242880
   UPLOAD_PATH=uploads
   ```

4. **Database Setup:**
   - Create a MySQL database named `psr_makeovers`
   - Update database credentials in `.env` file

5. **Start the server:**
   ```bash
   npm start
   ```

## 🔧 Configuration

### Database Configuration
Update the `.env` file to match your MySQL setup:
```env
DB_HOST=localhost
DB_NAME=psr_makeovers
DB_USER=root
DB_PASS=your_password
```

### Default Admin Account
The system automatically creates a default admin account:
- **Email**: admin@psrmakeovers.com
- **Password**: admin123

## 📚 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login

### User Management
- `GET /api/users/profile` - Get user profile (authenticated)
- `PUT /api/users/profile` - Update user profile (authenticated)

### Services
- `GET /api/services` - Get all services (public)
- `GET /api/services/:id` - Get single service (public)
- `POST /api/services` - Create service (admin only)
- `PUT /api/services/:id` - Update service (admin only)
- `DELETE /api/services/:id` - Delete service (admin only)

### Bookings
- `POST /api/bookings` - Create booking (authenticated)
- `GET /api/bookings/user` - Get user's bookings (authenticated)
- `GET /api/bookings/admin` - Get all bookings (admin only)
- `PUT /api/bookings/:id/status` - Update booking status (admin only)
- `PUT /api/bookings/:id/cancel` - Cancel booking (user/admin)
- `GET /api/bookings/:id` - Get single booking (user/admin)

## 🔐 Authentication

All protected routes require a JWT token in the Authorization header:
```
Authorization: Bearer <your_jwt_token>
```

## 📁 File Structure

```
backend/
├── models/
│   ├── User.js
│   ├── Service.js
│   └── Booking.js
├── routes/
│   ├── auth.js
│   ├── users.js
│   ├── services.js
│   └── bookings.js
├── middleware/
│   └── auth.js
├── uploads/          # Service images
├── server.js
├── sequelize.js
├── package.json
└── README.md
```

## 🗄️ Database Models

### User
- `id` (Primary Key)
- `name` (String)
- `email` (String, Unique)
- `password` (String, Hashed)
- `role` (String: 'user' or 'admin')

### Service
- `id` (Primary Key)
- `name` (String)
- `description` (Text)
- `price` (Decimal)
- `image` (String - filename)

### Booking
- `id` (Primary Key)
- `userId` (Foreign Key to User)
- `serviceId` (Foreign Key to Service)
- `date` (Date)
- `time` (String)
- `status` (String: 'pending', 'confirmed', 'completed', 'cancelled')

## 🖼️ Image Upload

Service images are uploaded to the `uploads/` directory and served from `/uploads/` endpoint.

**Image Requirements:**
- Format: JPG, PNG, GIF
- Max Size: 5MB
- Field Name: `image`

## 🚦 Status Codes

- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `500` - Server Error

## 🔧 Development

For development with auto-restart:
```bash
npm run dev
```

## 📝 Environment Variables

You can set these environment variables in `.env`:
- `PORT` - Server port (default: 5000)
- `DB_HOST` - Database host
- `DB_NAME` - Database name
- `DB_USER` - Database user
- `DB_PASS` - Database password
- `JWT_SECRET` - JWT secret key
- `NODE_ENV` - Environment (development/production)

## 🐛 Troubleshooting

1. **Database Connection Error**: Check MySQL service and credentials in `.env`
2. **Port Already in Use**: Change PORT in `.env` file
3. **Image Upload Fails**: Check uploads directory permissions
4. **Express Error**: Make sure you're using Express 4.x (not 5.x)

## 📞 Support

For issues and questions, please contact the development team. 