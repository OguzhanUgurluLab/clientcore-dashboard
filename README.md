# 🚀 ClientCore Dashboard

A modern, full-stack SaaS dashboard for managing client projects with authentication, real-time analytics, and complete CRUD operations.

![Next.js](https://img.shields.io/badge/Next.js-16-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)
![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-green)
![Tailwind](https://img.shields.io/badge/Tailwind-4-cyan)

## ✨ Features

- 🔐 **Authentication** - Secure login/register with NextAuth + bcrypt
- 📊 **Dashboard Analytics** - Real-time stats with interactive charts
- 📁 **Project Management** - Full CRUD operations
- 🔍 **Search & Filter** - Find projects instantly
- 📱 **Responsive Design** - Works perfectly on mobile and desktop
- 🎨 **Modern UI** - Dark theme with smooth animations
- 🚀 **Production Ready** - Deployed on Vercel

## 🛠️ Tech Stack

- **Framework:** Next.js 16 (App Router, Turbopack)
- **Language:** TypeScript
- **Styling:** Tailwind CSS + shadcn/ui
- **Database:** MongoDB Atlas + Mongoose
- **Authentication:** NextAuth.js (JWT strategy)
- **Validation:** Zod
- **Charts:** Recharts
- **Notifications:** Sonner
- **Icons:** Lucide React
- **Deployment:** Vercel

## 🎯 Key Features Detail

### Authentication
- Email/password registration with validation
- Auto-login after registration
- Protected routes via middleware
- Session management (JWT, 30 days)
- Secure password hashing (bcrypt, 12 rounds)

### Dashboard
- Welcome section with user name
- 4 metric cards (Total, Active, Completed, Budget)
- Donut chart for project status distribution
- Recent projects list (last 5)

### Projects Management
- Create, read, update, delete projects
- Search by project name or client
- Filter by status (Planned/Active/Completed)
- Demo data seed (one-click 6 projects)
- Confirmation dialogs for destructive actions

### Mobile Responsive
- Hamburger menu for mobile
- Slide-in sidebar
- Touch-friendly UI
- Optimized layouts

## 🚀 Getting Started

### Prerequisites
- Node.js 20+
- MongoDB Atlas account (free tier)
- npm or yarn

### Installation

1. Clone the repository:
\`\`\`bash
git clone https://github.com/YOUR_USERNAME/clientcore-dashboard.git
cd clientcore-dashboard
\`\`\`

2. Install dependencies:
\`\`\`bash
npm install
\`\`\`

3. Set up environment variables:
\`\`\`bash
cp .env.example .env.local
\`\`\`

Update `.env.local` with your values:
\`\`\`env
MONGODB_URI=your_mongodb_connection_string
NEXTAUTH_SECRET=your_secret_key
NEXTAUTH_URL=http://localhost:3000
\`\`\`

4. Run the development server:
\`\`\`bash
npm run dev
\`\`\`

5. Open [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

\`\`\`
src/
├── app/
│   ├── (auth)/           # Auth pages (login, register)
│   ├── (dashboard)/      # Protected dashboard pages
│   ├── api/              # API routes
│   │   ├── auth/         # NextAuth endpoints
│   │   ├── register/     # Registration endpoint
│   │   └── projects/     # Project CRUD endpoints
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── dashboard/        # Dashboard components
│   └── ui/               # shadcn/ui components
├── lib/
│   ├── auth.ts          # NextAuth config
│   ├── db.ts            # MongoDB connection
│   └── utils.ts
├── models/              # Mongoose models
└── types/               # TypeScript types
\`\`\`

## 🌐 Deployment

This project is deployed on Vercel. To deploy your own:

1. Push to GitHub
2. Import to Vercel
3. Add environment variables
4. Deploy

## 📸 Screenshots

### Dashboard
Overview of projects with real-time stats and status chart.

### Projects Page
Full CRUD operations with search and filtering.

### Authentication
Clean and modern login/register flow.

## 👨‍💻 Author

**Oğuzhan U.**
- Upwork: [Profile Link](https://www.upwork.com/freelancers/~016c56cec5f7826866)
- GitHub: [@OguzhanUgurluLab](https://github.com/OguzhanUgurluLab)

## 📝 License

MIT License - feel free to use this project for learning or as a starter template.

---

⭐ If you found this project helpful, please give it a star!