# Setup and Deployment Guide

## Current Environment Status

This application has been developed in an environment with **INTEGRATIONS_ONLY** network mode, which means:
- ❌ No direct internet access to PyPI or external package repositories
- ❌ Cannot install packages via pip during development
- ✅ Code is complete and ready for deployment in environments with internet access

## Installation in Production/Development Environments

### For Environments WITH Internet Access

Follow the standard installation steps from README.md:

```bash
# 1. Navigate to the project directory
cd AccessibilityPublic

# 2. Create a virtual environment
python3 -m venv venv

# 3. Activate the virtual environment
source venv/bin/activate  # On Linux/Mac
# OR
venv\Scripts\activate     # On Windows

# 4. Install dependencies
pip install -r requirements.txt

# 5. Run the application
python app.py

# 6. Open browser to http://localhost:5000
```

### Alternative: Using System Packages

If you prefer system packages instead of a virtual environment:

```bash
# On Ubuntu/Debian
sudo apt-get update
sudo apt-get install python3-flask python3-requests python3-bs4

# On Fedora/RHEL/CentOS
sudo dnf install python3-flask python3-requests python3-beautifulsoup4

# On macOS with Homebrew
brew install python3
pip3 install flask requests beautifulsoup4

# Then run
python3 app.py
```

## Docker Deployment (Recommended for Production)

For production deployments or environments with restricted access, use Docker:

### Option 1: Docker Compose (Easiest)

Create a `docker-compose.yml` file:

```yaml
version: '3.8'

services:
  accessibility-checker:
    build: .
    ports:
      - "5000:5000"
    environment:
      - FLASK_ENV=production
    restart: unless-stopped
```

Create a `Dockerfile`:

```dockerfile
FROM python:3.11-slim

WORKDIR /app

# Copy requirements first for better caching
COPY requirements.txt .

# Install dependencies
RUN pip install --no-cache-dir -r requirements.txt

# Copy application code
COPY . .

# Expose port
EXPOSE 5000

# Run with production server
CMD ["python", "app.py"]
```

Then run:

```bash
docker-compose up -d
```

### Option 2: Docker Only

```bash
# Build the image
docker build -t accessibility-checker .

# Run the container
docker run -d -p 5000:5000 --name accessibility-checker accessibility-checker

# View logs
docker logs accessibility-checker

# Stop the container
docker stop accessibility-checker
```

## Testing Without Installation

You can validate the application structure and logic without installing dependencies:

### Check File Structure

```bash
ls -la AccessibilityPublic/
# Should show:
# - app.py (main application)
# - requirements.txt (dependencies)
# - README.md (documentation)
# - templates/index.html (web interface)
# - test_samples/ (example files)
# - test_checker.py (validation script)
```

### Validate Python Syntax

```bash
python3 -m py_compile app.py
python3 -m py_compile test_checker.py
```

### Review the Code

The application consists of:

1. **app.py**: Main Flask application with accessibility checking logic
2. **templates/index.html**: Modern, responsive web interface
3. **test_checker.py**: Standalone test to validate checking logic
4. **test_samples/**: Example HTML files for testing

## Production Considerations

### 1. Use a Production WSGI Server

Replace the development server with Gunicorn or uWSGI:

```bash
# Install gunicorn
pip install gunicorn

# Run with gunicorn
gunicorn -w 4 -b 0.0.0.0:5000 app:app
```

Update requirements.txt:
```
Flask==3.0.0
requests==2.31.0
beautifulsoup4==4.12.2
Werkzeug==3.0.1
gunicorn==21.2.0
```

### 2. Configure Environment Variables

Create a `.env` file:

```bash
FLASK_ENV=production
SECRET_KEY=your-secret-key-here
MAX_CONTENT_LENGTH=16777216
REQUEST_TIMEOUT=10
```

### 3. Set Up Nginx Reverse Proxy

```nginx
server {
    listen 80;
    server_name accessibility-checker.yourdomain.com;

    location / {
        proxy_pass http://localhost:5000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    }
}
```

### 4. Enable HTTPS

```bash
# Install certbot
sudo apt-get install certbot python3-certbot-nginx

# Get SSL certificate
sudo certbot --nginx -d accessibility-checker.yourdomain.com
```

## Monitoring and Logging

### Application Logs

```python
# Add to app.py for production logging
import logging
from logging.handlers import RotatingFileHandler

if not app.debug:
    handler = RotatingFileHandler('accessibility_checker.log', maxBytes=10000, backupCount=3)
    handler.setLevel(logging.INFO)
    app.logger.addHandler(handler)
```

### Health Check Endpoint

Add to app.py:

```python
@app.route('/health')
def health_check():
    return jsonify({'status': 'healthy', 'timestamp': datetime.now().isoformat()})
```

## Scaling Considerations

For high-traffic deployments:

1. **Horizontal Scaling**: Run multiple instances behind a load balancer
2. **Caching**: Add Redis for caching repeated URL checks
3. **Rate Limiting**: Implement rate limiting to prevent abuse
4. **Queue System**: Use Celery for async processing of large sites

## Security Best Practices

1. **Keep dependencies updated**: Regularly run `pip install --upgrade`
2. **Set rate limits**: Prevent DoS attacks
3. **Validate all inputs**: Already implemented in the application
4. **Use HTTPS**: Always in production
5. **Monitor logs**: Watch for suspicious activity
6. **Restrict origins**: Add CORS configuration if needed

## Troubleshooting Installation

### Problem: pip install fails

**Solution 1**: Check network connectivity
```bash
ping pypi.org
```

**Solution 2**: Use a mirror
```bash
pip install -r requirements.txt -i https://pypi.tuna.tsinghua.edu.cn/simple
```

**Solution 3**: Install packages individually
```bash
pip install Flask==3.0.0
pip install requests==2.31.0
pip install beautifulsoup4==4.12.2
```

### Problem: Port 5000 already in use

**Solution**: Use a different port
```bash
python app.py --port 8080
# Or modify app.py: app.run(port=8080)
```

### Problem: Permission denied

**Solution**: Run with appropriate permissions or use a different port (>1024)
```bash
python app.py  # Will use port 5000 by default
```

## Next Steps

1. ✅ Code is complete and ready
2. ⏳ Deploy to environment with internet access
3. ⏳ Install dependencies
4. ⏳ Test the application
5. ⏳ Configure for production (optional)

## Quick Start Script

Save this as `quick_start.sh`:

```bash
#!/bin/bash

echo "Setting up Web Accessibility Checker..."

# Create virtual environment
python3 -m venv venv
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Run application
echo "Starting application on http://localhost:5000"
python app.py
```

Make it executable:
```bash
chmod +x quick_start.sh
./quick_start.sh
```

## Support

For issues or questions:
1. Check README.md for basic usage
2. Review this deployment guide
3. Check application logs
4. Refer to Flask documentation: https://flask.palletsprojects.com/
