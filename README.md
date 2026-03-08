# MEDDICAL - Hospital Website

A modern, full-stack hospital website built with Next.js 14, featuring a complete admin panel for content management.

## Features

- 🏥 Modern hospital website with multiple pages
- 👨‍⚕️ Doctor profiles and specializations
- 📅 Appointment booking system
- 🏢 Department management
- 📰 News and articles
- 💊 Services showcase
- 🔐 Admin panel for content management
- 📱 Fully responsive design
- 🎨 Clean and professional UI

## Tech Stack

- **Frontend**: Next.js 14, React 18, TypeScript
- **Backend**: Next.js API Routes
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT
- **Styling**: CSS Modules
- **Icons**: React Icons

## Getting Started

### Prerequisites

- Node.js 18+ installed
- MongoDB installed and running

### Installation

1. Install dependencies:
\`\`\`bash
npm install
\`\`\`

2. Set up environment variables:
   - Copy `.env.local` and update with your MongoDB URI
   - Change JWT_SECRET to a secure random string

3. Run the development server:
\`\`\`bash
npm run dev
\`\`\`

4. Open [http://localhost:3000](http://localhost:3000)

### Admin Panel

Access the admin panel at `/admin/login`

Default credentials (create these on first run):
- Email: admin@meddical.com
- Password: admin123

## Project Structure

\`\`\`
src/
├── app/                    # Next.js app directory
│   ├── (main)/            # Main website pages
│   ├── admin/             # Admin panel pages
│   └── api/               # API routes
├── components/            # Reusable components
├── lib/                   # Utilities and database
└── models/                # MongoDB models
\`\`\`

## Pages

- Home
- About Us
- Services
- Doctors
- Departments
- News
- Contact
- Appointment Booking
- Admin Dashboard

## License

This project is for educational purposes.
