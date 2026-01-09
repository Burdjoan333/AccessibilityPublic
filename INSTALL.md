# Installation Guide

## Quick Start

### 1. Install Python Dependencies

If you don't have pip installed:
```bash
# For Debian/Ubuntu
sudo apt-get install python3-pip

# For RHEL/Fedora/CentOS
sudo dnf install python3-pip

# For macOS
brew install python3
```

### 2. Install Project Dependencies

```bash
pip3 install -r requirements.txt
```

Or install manually:
```bash
pip3 install Flask==3.0.0
pip3 install beautifulsoup4==4.12.2
pip3 install lxml==4.9.3
pip3 install requests==2.31.0
pip3 install Werkzeug==3.0.1
```

### 3. Run the Application

```bash
python3 run.py
```

The application will be available at: http://localhost:5000

### 4. Run Tests (Optional)

```bash
python3 -m unittest discover tests -v
```

## Docker Installation (Alternative)

If you prefer using Docker:

```bash
# Build the image
docker build -t accessibility-scanner .

# Run the container
docker run -p 5000:5000 accessibility-scanner
```

## Troubleshooting

### Module Not Found Errors
If you get "ModuleNotFoundError", ensure all dependencies are installed:
```bash
pip3 install -r requirements.txt
```

### Permission Errors
If you get permission errors, use a virtual environment:
```bash
python3 -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
```

### Port Already in Use
If port 5000 is in use, specify a different port:
```bash
export PORT=8080
python3 run.py
```
