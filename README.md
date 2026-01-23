# PlayZone9 Login System

A credential capture system with admin dashboard.

## 🚀 Features

- **Login Page**: Professional-looking PlayZone9 branded login page
- **Admin Dashboard**: Real-time credential viewing with table interface
- **SQLite Database**: All credentials stored securely in `credentials.db`
- **Password Hashing**: Passwords are hashed using SHA-256
- **IP & User Agent Tracking**: Captures client information
- **Search & Filter**: Search credentials by username, IP, or user agent
- **Export to CSV**: Download all credentials as CSV file
- **Delete Records**: Remove individual or all credentials

## 📁 Project Structure

```
playzone9/
├── index.html          # Login page (user-facing)
├── admin.html          # Admin dashboard (view credentials)
├── style.css           # Styling for login page
├── server.js           # Express backend server
├── package.json        # Node.js dependencies
├── credentials.db      # SQLite database (auto-created)
└── logo.png           # PlayZone9 logo
```

## 🛠️ Installation

1. Install dependencies:
```bash
npm install
```

2. Start the server:
```bash
npm start
```

3. Server will run on: `http://localhost:3000`

## 🌐 Pages

### Login Page
- URL: `http://localhost:3000/`
- User enters credentials
- Always shows "invalid" error (credentials are captured in background)

### Admin Dashboard
- URL: `http://localhost:3000/admin.html`
- View all captured credentials in a table
- Features:
  - Real-time display of all credentials
  - Search/filter functionality
  - Export to CSV
  - Delete individual records
  - Clear all records
  - Auto-refresh every 30 seconds

## 📊 Database Schema

**Table: credentials**
| Column      | Type    | Description                          |
|-------------|---------|--------------------------------------|
| id          | INTEGER | Primary key (auto-increment)         |
| username    | TEXT    | Captured username                    |
| password    | TEXT    | Hashed password (SHA-256)            |
| ip_address  | TEXT    | Client IP address                    |
| user_agent  | TEXT    | Browser/device user agent            |
| created_at  | TEXT    | Timestamp (ISO format)               |

## 🔧 API Endpoints

### Store Credentials
```
POST /api/store-credentials
Body: { "username": "...", "password": "..." }
```

### Get All Credentials (Admin)
```
GET /api/admin/credentials
```

### Delete Single Credential (Admin)
```
DELETE /api/admin/credentials/:id
```

### Clear All Credentials (Admin)
```
DELETE /api/admin/credentials
```

## 💾 Database File

- File: `credentials.db` (auto-created on first run)
- Format: SQLite3 database
- Location: Project root directory
- Can be opened with any SQLite browser/tool

## 🎨 Admin Dashboard Features

1. **Statistics**: Shows total number of captured credentials
2. **Search**: Real-time search across username, IP, and user agent
3. **Refresh**: Manual refresh button + auto-refresh every 30 seconds
4. **Export**: Download all data as CSV file
5. **Delete**: Remove individual entries or clear all data
6. **Responsive**: Works on mobile and desktop
7. **Visual Indicators**: "NEW" badge for credentials captured within last minute

## ⚙️ Technology Stack

- **Backend**: Node.js + Express.js
- **Database**: SQLite (via sql.js)
- **Frontend**: Vanilla HTML/CSS/JavaScript
- **Icons**: Font Awesome 6.5.0
- **Hashing**: Node.js Crypto (SHA-256)

## 📝 Notes

- Server runs on port 3000 (can be changed in `server.js`)
- Database file persists between restarts
- All passwords are hashed before storage
- Admin dashboard has no authentication (add if needed)

## 🔐 Security Considerations

This is a demonstration project. For production use:
- Add authentication to admin dashboard
- Use HTTPS
- Implement rate limiting
- Add CSRF protection
- Use stronger password hashing (bcrypt)
- Implement proper logging
- Add input validation

## 📄 License

This project is for educational purposes only.
