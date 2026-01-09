@echo off
REM Quick Start Script for Windows
REM This script helps you set up and run the Accessibility Testing Application

echo.
echo ======================================================
echo    Accessibility Testing Application - Quick Start
echo ======================================================
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if %errorlevel% neq 0 (
    echo [ERROR] Node.js is not installed. Please install Node.js 16+ and try again.
    pause
    exit /b 1
)

for /f "tokens=*" %%i in ('node --version') do set NODE_VERSION=%%i
echo [OK] Node.js %NODE_VERSION% detected
echo.

REM Check if npm is installed
where npm >nul 2>nul
if %errorlevel% neq 0 (
    echo [ERROR] npm is not installed. Please install npm and try again.
    pause
    exit /b 1
)

for /f "tokens=*" %%i in ('npm --version') do set NPM_VERSION=%%i
echo [OK] npm %NPM_VERSION% detected
echo.

REM Install server dependencies
echo Installing server dependencies...
cd server
if not exist "node_modules\" (
    call npm install
    if %errorlevel% equ 0 (
        echo [OK] Server dependencies installed
    ) else (
        echo [ERROR] Failed to install server dependencies
        pause
        exit /b 1
    )
) else (
    echo [OK] Server dependencies already installed
)
echo.

REM Install client dependencies
echo Installing client dependencies...
cd ..\client
if not exist "node_modules\" (
    call npm install
    if %errorlevel% equ 0 (
        echo [OK] Client dependencies installed
    ) else (
        echo [ERROR] Failed to install client dependencies
        pause
        exit /b 1
    )
) else (
    echo [OK] Client dependencies already installed
)
echo.

REM Create .env file if it doesn't exist
cd ..\server
if not exist ".env" (
    echo Creating server .env file...
    copy .env.example .env >nul
    echo [OK] Server .env file created
) else (
    echo [OK] Server .env file already exists
)
echo.

REM Instructions
echo ======================================================
echo    Setup Complete!
echo ======================================================
echo.
echo To start the application, open TWO command prompts:
echo.
echo Command Prompt 1 (Backend):
echo   cd server
echo   npm start
echo.
echo Command Prompt 2 (Frontend):
echo   cd client
echo   npm start
echo.
echo The application will be available at:
echo   Frontend: http://localhost:3000
echo   Backend:  http://localhost:5000
echo.
echo For development with auto-reload:
echo   Backend:  npm run dev
echo   Frontend: npm start
echo.
echo ======================================================
echo    Need help? Check the README.md file
echo ======================================================
echo.
pause
