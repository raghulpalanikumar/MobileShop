# Mobile Accessories E-commerce Store

A full-stack e-commerce web application for mobile accessories built with the MERN stack.

## 🚀 Features

- **User Authentication**: JWT-based signup/login with role-based access control (User/Admin)
- **Public Product Browsing**: Anyone can view products without logging in
- **Admin Dashboard**: Protected admin panel for product management (CRUD operations)
- **Responsive Design**: Amazon-like UI with modern, premium aesthetics
- **Secure**: Password hashing with bcrypt, JWT tokens, and role-based middleware

## 📁 Project Structure

```
d:/Work/MA/
├── backend/           # Node.js + Express server
│   ├── models/        # Mongoose schemas (User, Product)
│   ├── routes/        # API routes (auth, products)
│   ├── middleware/    # Auth & Admin middleware
│   ├── index.js       # Server entry point
│   └── .env           # Environment variables
│
└── mobileac/          # React + Vite frontend
    └── src/
        ├── pages/     # All page components
        ├── components/# Reusable components (Navbar)
        ├── api.js     # Axios API service
        └── App.jsx    # Main app with routing
```

## 🛠️ Tech Stack

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT (jsonwebtoken) + bcrypt
- **Others**: CORS, dotenv

### Frontend
- **Framework**: React 18
- **Build Tool**: Vite
- **Routing**: React Router DOM
- **HTTP Client**: Axios
- **Icons**: Lucide React
- **Styling**: Pure CSS with modern gradients and animations

## 📋 Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or Atlas connection)
- npm or yarn

## ⚙️ Setup Instructions

### 1. Backend Setup

```bash
cd d:/Work/MA/backend

# Install dependencies
npm install

# Configure environment variables (.env file already created)
# Update MONGO_URI if using MongoDB Atlas
# Update JWT_SECRET for production

# Start the server
npm start
# Or for development with auto-reload:
npm install -g nodemon
npm run dev
```

Backend runs on: `http://localhost:5000`

### 2. Frontend Setup

```bash
cd d:/Work/MA/mobileac

# Install dependencies
npm install

# Start development server
npm run dev
```

Frontend runs on: `http://localhost:5173`

## 📝 API Endpoints

### Authentication
- `POST /api/auth/signup` - Register new user
- `POST /api/auth/login` - Login user

### Products
- `GET /api/products` - Get all products (public)
- `GET /api/products/:id` - Get single product (public)
- `POST /api/products` - Create product (admin only)
- `PUT /api/products/:id` - Update product (admin only)
- `DELETE /api/products/:id` - Delete product (admin only)

## 👥 User Roles

### User (Default)
- Browse products
- View product details
- Access requires login for future cart/order features

### Admin
- All user permissions
- Access admin dashboard
- Add, edit, and delete products

**Note**: When signing up, you can select "Admin" role for testing purposes.

## 🎨 Features Breakdown

### Core Pages
1. **Home Page** - Product listing grid with search bar
2. **Product Details** - Full product information and add to cart
3. **Login Page** - User authentication
4. **Signup Page** - User registration with role selection
5. **Admin Dashboard** - Product management interface

### Design Highlights
- Amazon-inspired navigation bar
- Gradient backgrounds and smooth animations
- Responsive grid layouts
- Modal forms for product management
- Stock status badges
- Hover effects and micro-interactions

## 🔒 Security Features

- Password hashing with bcrypt (10 salt rounds)
- JWT token authentication
- Protected routes with middleware
- Role-based access control
- Secure HTTP-only practices

## 🚦 Getting Started

1. **Start MongoDB** (if using local installation)
2. **Start Backend Server**:
   ```bash
   cd backend
   npm start
   ```
3. **Start Frontend**:
   ```bash
   cd mobileac
   npm run dev
   ```
4. **Create Admin Account**: Visit signup page and select "Admin" role
5. **Add Products**: Login as admin and use the dashboard to add products
6. **Browse**: Visit home page to see products

## 📦 Sample Product Data

Use these sample image URLs when adding products:
- Chargers: `https://images.unsplash.com/photo-1583863788434-e58a36330cf0`
- Cases: `https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb`
- Headphones: `https://images.unsplash.com/photo-1505740420928-5e560c06d30e`

## 🌐 Environment Variables

Backend `.env`:
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/mobile-accessories
JWT_SECRET=your_jwt_secret_key_here_change_in_production
```

## 📱 Responsive Design

The application is fully responsive and works across:
- Desktop (1200px+)
- Tablet (768px - 1199px)
- Mobile (< 768px)

## 🎯 Future Enhancements

- Shopping cart functionality
- Order management
- Payment integration
- Product reviews and ratings
- Image upload for products
- Search and filter functionality
- User profile management

## 📄 License

MIT License - Feel free to use this project for learning and development.

---

Built with ❤️ using MERN Stack
"# MobileShop" 
