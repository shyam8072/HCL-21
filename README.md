# Hotel Booking Website - React Frontend

A complete Hotel Booking Website frontend built with **React** featuring a full booking system with authentication, hotel search, filtering, room selection, booking management, and an admin dashboard.

## ✨ Features

### 1. **Authentication System**
- User Login & Registration
- Admin Login & Registration
- JWT-based authentication with localStorage
- Role-based access control
- Protected routes based on user role

### 2. **User Features**
- **Home Page**: Browse hotels with filtering options
- **Search & Filter**: 
  - Filter by location
  - Filter by price range
  - Filter by rating
- **Hotel Details**: View detailed hotel information with facilities and amenities
- **Room Management**:
  - View different room categories (Standard, Deluxe, Suite)
  - Filter rooms by category, price, capacity, and amenities
  - Check room availability
- **Booking System**:
  - Select check-in and check-out dates
  - Specify number of guests
  - Automatic price calculation
  - Booking confirmation page with booking ID
- **My Bookings**: View all user bookings with status and ability to cancel

### 3. **Admin Dashboard**
- **Hotel Management**: Add, Edit, Delete hotels
- **Room Management**: Add, Edit, Delete rooms for hotels
- **Bookings View**: View all system bookings

### 4. **Additional Features**
- Responsive design (Mobile, Tablet, Desktop)
- Loading spinners during data fetch
- Error handling and validation
- Bootstrap UI styling with custom CSS
- Mock API calls with simulated delay
- Demo credentials for testing

## 🏗️ Project Structure

```
hotel/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Auth/
│   │   │   ├── Login.js
│   │   │   ├── Register.js
│   │   │   └── Auth.css
│   │   ├── User/
│   │   │   ├── Home.js
│   │   │   ├── HotelCard.js
│   │   │   ├── SearchFilter.js
│   │   │   ├── HotelDetails.js
│   │   │   ├── RoomCard.js
│   │   │   ├── RoomFilter.js
│   │   │   ├── Booking.js
│   │   │   ├── BookingConfirmation.js
│   │   │   ├── MyBookings.js
│   │   │   ├── User.css
│   │   │   └── Booking.css
│   │   ├── Admin/
│   │   │   ├── AdminDashboard.js
│   │   │   ├── AdminHotels.js
│   │   │   ├── AdminRooms.js
│   │   │   └── Admin.css
│   │   └── Common/
│   ├── services/
│   │   ├── authService.js
│   │   ├── hotelService.js
│   │   └── bookingService.js
│   ├── utils/
│   │   ├── dummyData.js
│   │   └── validation.js
│   ├── App.js
│   ├── App.css
│   ├── index.js
│   ├── index.css
│   └── reportWebVitals.js
├── package.json
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v14+)
- npm or yarn

### Installation

1. **Navigate to project directory**:
   ```bash
   cd hotel
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm start
   ```
   The app will open at `http://localhost:3001` (or port 3000 if available)

### Build for Production
```bash
npm run build
```

## 🔐 Demo Credentials

### User Account
- **Email**: user@example.com
- **Password**: user123

### Admin Account
- **Email**: admin@example.com
- **Password**: admin123

## 📱 Available Routes

### Public Routes
- `/login` - Login page
- `/register` - Registration page

### User Routes (Protected)
- `/home` - Hotel listing and search
- `/hotel/:hotelId` - Hotel details and rooms
- `/booking/:hotelId/:roomId` - Booking form
- `/booking-confirmation/:bookingId` - Booking confirmation
- `/my-bookings` - User's bookings

### Admin Routes (Protected)
- `/admin-dashboard` - Admin dashboard with hotel and room management

## 🎨 Technologies Used

- **React** 18.3.1 - Frontend framework
- **React Router** 7.13.2 - Client-side routing
- **Bootstrap** 5.3.8 - UI framework
- **Axios** 1.14.0 - HTTP client
- **CSS3** - Custom styling and responsive design

## 📦 Key Components

### Auth Components
- **Login.js**: User and Admin login with validation
- **Register.js**: User registration with validation

### User Components
- **Home.js**: Main page with hotel listing and search
- **HotelDetails.js**: Hotel info, rooms, and filtering
- **Booking.js**: Booking form with date and guest selection
- **BookingConfirmation.js**: Confirmation page with booking details
- **MyBookings.js**: View and manage user bookings

### Admin Components
- **AdminDashboard.js**: Main admin interface
- **AdminHotels.js**: Hotel management (CRUD)
- **AdminRooms.js**: Room management (CRUD)

### Services
- **authService.js**: Authentication and user management
- **hotelService.js**: Hotel and search operations
- **bookingService.js**: Booking and room operations

## 🎯 Sample Data

### Hotels (6 total)
1. Grand Hotel Palace (Chennai) - $120-$350/night
2. Coastal Resort Paradise (Coimbatore) - $130-$380/night
3. Mountain Lodge Retreat (Madurai) - $100-$300/night
4. Urban Business Hotel (Trichy) - $110-$320/night
5. Luxury Spa Wellness Hotel (Kanyakumari) - $150-$400/night
6. Historic Downtown Hotel (Salem) - $105-$290/night

### Room Categories
- **Standard**: Budget-friendly rooms
- **Deluxe**: Mid-range rooms with better amenities
- **Suite**: Luxury rooms with premium facilities

### Facilities
- WiFi
- Parking
- Pool
- Gym
- Spa
- Restaurant
- Meeting Rooms
- Yoga Studio
- Beach Access
- Water Sports

## ✅ Features Implemented

- ✅ User Authentication (Login/Register)
- ✅ Admin Authentication
- ✅ Hotel Search & Filters
- ✅ Room Filtering by Category, Price, Capacity, Amenities
- ✅ Booking System with Date and Guest Selection
- ✅ Dynamic Price Calculation
- ✅ Booking Confirmation with Booking ID
- ✅ My Bookings Page with Cancel Option
- ✅ Admin Hotel Management (Add/Edit/Delete)
- ✅ Admin Room Management (Add/Edit/Delete)
- ✅ Responsive Design (Mobile, Tablet, Desktop)
- ✅ Loading Spinners
- ✅ Error Handling & Validation
- ✅ Protected Routes Based on Role
- ✅ Mock API with Simulated Delays
- ✅ Bootstrap Styling
- ✅ Custom CSS with Modern UI

## 🔄 Data Flow

1. **Login** → User/Admin authenticated and stored in localStorage
2. **Home Page** → Fetch and display hotels with search filters
3. **Hotel Details** → Display hotel info and available rooms
4. **Room Selection** → Select specific room for booking
5. **Booking Form** → Enter booking details
6. **Confirmation** → Show booking summary with booking ID
7. **My Bookings** → View all confirmed and cancelled bookings

## 📝 Form Validations

- Email format validation
- Password minimum length (6 characters)
- Name minimum length (2 characters)
- Date validation (Future dates only)
- Guest capacity validation
- Check-out after check-in validation

## 🎨 Styling

- Custom gradient backgrounds (#667eea to #764ba2)
- Bootstrap components with customization
- Responsive grid layouts
- Hover effects and transitions
- Professional color scheme
- Mobile-first design approach

## 🐛 Known Warnings

The following ESLint warnings are present but don't affect functionality:
- Missing dependencies in useEffect (handled gracefully)
- Unused variables (can be cleaned up)
- Default exports (alternative pattern)

These can be fixed by:
1. Using useCallback for dependencies
2. Removing unused variables
3. Using named exports with proper pattern

## 🔮 Future Enhancements

- User profile management
- Payment gateway integration
- Email notifications
- Reviews and ratings
- Wishlist functionality
- Real-time availability updates
- Advanced filtering options
- Booking modification options
- Admin analytics dashboard
- Multi-language support

## 📄 License

This project is open source and available for educational purposes.

## 👨‍💻 Development Notes

- All data is stored in localStorage and component state (no backend)
- API calls are simulated with setTimeout to mimic network delay
- Bookings are stored in a mock array and can be modified by admin
- Room availability is updated when bookings are made/cancelled

## 🆘 Troubleshooting

### Port 3000 already in use?
```bash
$env:PORT=3001; npm start   # (on Windows)
PORT=3001 npm start         # (on Linux/Mac)
```

### Dependencies not installing?
```bash
npm install --force
```

### Build errors?
```bash
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

---

**Happy Booking! 🎉**
#   H C L - 2 1  
 