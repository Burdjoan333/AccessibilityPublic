# Quick Reference Guide

## 🚀 Starting the Application

### Method 1: Using Setup Scripts
```bash
# Linux/Mac
./setup.sh

# Windows
setup.bat
```

### Method 2: Manual Setup
```bash
# Terminal 1 - Backend
cd server
npm install
npm start

# Terminal 2 - Frontend
cd client
npm install
npm start
```

### Access Points
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000
- **Health Check**: http://localhost:5000/health

## 📝 Common Tasks

### Running Tests
```bash
# Server tests
cd server
npm test

# Client tests
cd client
npm test
```

### Development Mode (Auto-reload)
```bash
# Backend with nodemon
cd server
npm run dev

# Frontend with hot reload
cd client
npm start
```

### Building for Production
```bash
# Build client
cd client
npm run build
```

## 🔧 Configuration

### Server Environment Variables
Create `server/.env`:
```env
PORT=5000
CLIENT_URL=http://localhost:3000
NODE_ENV=development
```

### Client Environment Variables
Create `client/.env` (optional):
```env
REACT_APP_API_URL=http://localhost:5000/api
```

## 🌐 API Quick Reference

### Test URL
```bash
POST /api/test/url
Content-Type: application/json

{
  "url": "https://example.com",
  "wcagLevel": "AA",
  "standard": "WCAG2AA"
}
```

### Test HTML
```bash
POST /api/test/html
Content-Type: application/json

{
  "htmlContent": "<html>...</html>",
  "wcagLevel": "AA",
  "standard": "WCAG2AA"
}
```

### Generate PDF Report
```bash
POST /api/report/pdf
Content-Type: application/json

{
  "results": { /* test results object */ }
}
```

## 🐛 Troubleshooting

### Port Already in Use
```bash
# Kill process on port 5000
# Mac/Linux
lsof -ti:5000 | xargs kill -9

# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F
```

### Clear Node Modules
```bash
# Remove and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Puppeteer Issues
```bash
# Linux - Install dependencies
sudo apt-get update
sudo apt-get install -y chromium-browser

# Mac M1/M2
arch -x86_64 npm install puppeteer
```

## 📚 File Locations

### Main Configuration
- `server/package.json` - Server dependencies
- `client/package.json` - Client dependencies
- `server/.env` - Server environment
- `client/.env` - Client environment

### Source Code
- `server/server.js` - Express server
- `server/routes/` - API routes
- `server/services/` - Business logic
- `client/src/App.js` - Main React component
- `client/src/components/` - React components

### Documentation
- `README.md` - Main documentation
- `CONTRIBUTING.md` - Contribution guide
- `CHANGELOG.md` - Version history
- `sample-test.html` - Sample test file

## 🎯 Testing Examples

### Test a Website
1. Open http://localhost:3000
2. Select "Test URL"
3. Enter: https://example.com
4. Click "Run Accessibility Test"

### Test HTML File
1. Select "Test HTML"
2. Upload `sample-test.html`
3. Click "Run Accessibility Test"

### Generate Reports
1. After test completes
2. Click "Export PDF" or "Export HTML"
3. Report downloads automatically

## ⚡ Quick Commands

```bash
# Install all dependencies
cd server && npm install && cd ../client && npm install

# Start both servers (requires 2 terminals)
cd server && npm start
cd client && npm start

# Check server health
curl http://localhost:5000/health

# View server logs
cd server && npm start | tee server.log

# Format code (if prettier is installed)
npx prettier --write "**/*.{js,jsx,json,css,md}"
```

## 🔍 Useful Queries

### Check Package Versions
```bash
node --version
npm --version
```

### View Installed Packages
```bash
cd server && npm list --depth=0
cd client && npm list --depth=0
```

### Update Packages
```bash
npm update
```

## 📊 WCAG Standards Reference

### Levels
- **Level A**: Minimum compliance
- **Level AA**: Recommended (most common)
- **Level AAA**: Enhanced compliance

### Standards
- **WCAG2A**: WCAG 2.0/2.1 Level A
- **WCAG2AA**: WCAG 2.0/2.1 Level AA
- **WCAG2AAA**: WCAG 2.0/2.1 Level AAA
- **WCAG21AA**: WCAG 2.1 Level AA

## 🛡️ Security Notes

- Rate limit: 100 requests per 15 minutes
- File upload limit: 5MB
- Helmet security headers enabled
- CORS configured for localhost:3000
- XSS protection enabled
- Input validation on all endpoints

## 🔗 Helpful Links

- [axe-core Documentation](https://github.com/dequelabs/axe-core)
- [WCAG 2.1 Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)
- [React Documentation](https://react.dev/)
- [Express Documentation](https://expressjs.com/)
- [Puppeteer Documentation](https://pptr.dev/)

## 💡 Tips

1. **Large websites**: May take 30+ seconds to test
2. **Memory**: PDF generation requires adequate RAM
3. **Network**: URL testing requires internet access
4. **Browser**: Works best in Chrome, Firefox, Safari
5. **Mobile**: Responsive design works on mobile browsers

## 🆘 Getting Help

1. Check the README.md
2. Review CONTRIBUTING.md
3. Look at example in sample-test.html
4. Search GitHub issues
5. Create new issue with details

---

**Quick Tip**: Keep both terminal windows open while developing - one for backend, one for frontend!
