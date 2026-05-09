# CRM Pro - Sales Lead Management System

A premium, full-stack CRM application built for modern sales teams. Features lead tracking, pipeline management, and real-time dashboard analytics.

## 🚀 Tech Stack

- **Frontend**: React (Vite), Lucide Icons, Recharts, Framer Motion
- **Backend**: Node.js, Express
- **Database**: SQLite
- **Authentication**: JWT (JSON Web Tokens)
- **Styling**: Modern Vanilla CSS with Glassmorphism aesthetics

## ✨ Features

- **Authentication**: Secure login system with JWT and persistent sessions.
- **Lead Management**: Full CRUD operations for sales leads with detailed fields.
- **Lead Pipeline**: Track leads through stages (New, Contacted, Qualified, Proposal Sent, Won, Lost).
- **Interactive Dashboard**: Visual analytics of lead distribution, conversion rates, and deal values.
- **Interaction Timeline**: Add and track notes/updates for each lead with timestamping.
- **Search & Filtering**: Comprehensive search and multi-parameter filtering (Status, Source, Salesperson).
- **Premium UI**: Responsive design with a dark mode aesthetic, glassmorphism, and smooth animations.

## 🛠️ Setup Instructions

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### 1. Clone the Repository
```bash
git clone <your-repo-url>
cd CRM
```

### 2. Backend Setup
```bash
cd server
npm install
# The database (crm.db) will be automatically created and seeded on first run
npm start
```
The server will run on `http://localhost:5000`.

### 3. Frontend Setup
```bash
cd client
npm install
npm run dev
```
The application will be available at `http://localhost:5173`.

### 4. Environment Variables

Create a `.env` file in the `server` directory (optional, has defaults):
```env
PORT=5000
JWT_SECRET=your_super_secret_crm_key
```

## 🔐 Test Login Credentials

- **Email**: `admin@example.com`
- **Password**: `password123`

## 📊 Database Schema

- **Users**: Authentication and role management.
- **Leads**: Core lead information (Name, Company, Status, Deal Value, Source, Salesperson).
- **Notes**: Timeline of interactions linked to specific leads, tracking content and creator.

## ⚠️ Known Limitations

- **Image Uploads**: Profile pictures for leads are not currently implemented.
- **Real-time**: Dashboard requires a refresh or re-mount to see the latest changes (no WebSockets).
- **Bulk Actions**: Leads must be managed individually; no bulk delete or status update.

## 📝 Reflection

This project was designed to showcase a balance between technical functionality and user experience. 
- **Challenge**: Implementing a robust filtering system on the backend while maintaining a clean frontend state.
- **Solution**: Used Express query parameters to handle filtering at the database level for performance.
- **Improvement**: If given more time, I would add lead enrichment APIs and email integration.

## 🎥 Demo Video
[Link to your demo video here]

---
*Created for the Intern Developer Assessment.*
