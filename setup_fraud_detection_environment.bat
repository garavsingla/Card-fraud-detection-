@echo off
setlocal
title Fraud Detection - Environment Setup

echo ==========================================
echo   Fraud Detection Project Environment Setup
echo ==========================================
echo.

cd /d "%~dp0"

where py >nul 2>nul
if errorlevel 1 (
    echo ERROR: Python Launcher (py) was not found.
    echo Install Python 3.11 from https://www.python.org/downloads/release/python-3119/
    echo During installation, enable the Python Launcher.
    pause
    exit /b 1
)

py -3.11 --version >nul 2>nul
if errorlevel 1 (
    echo ERROR: Python 3.11 is not installed or not detected.
    echo Install Python 3.11 from:
    echo https://www.python.org/downloads/release/python-3119/
    pause
    exit /b 1
)

if not exist "requirements.txt" (
    echo ERROR: requirements.txt was not found.
    echo Put this BAT file in the main project folder beside requirements.txt.
    pause
    exit /b 1
)

if not exist ".venv\Scripts\python.exe" (
    echo Creating the .venv environment...
    py -3.11 -m venv .venv
    if errorlevel 1 (
        echo ERROR: Could not create the virtual environment.
        pause
        exit /b 1
    )
) else (
    echo Existing .venv environment found. Reusing it.
)

echo.
echo Updating pip...
".venv\Scripts\python.exe" -m pip install --upgrade pip
if errorlevel 1 (
    echo ERROR: Could not update pip.
    pause
    exit /b 1
)

echo.
echo Installing project requirements...
".venv\Scripts\python.exe" -m pip install -r requirements.txt
if errorlevel 1 (
    echo ERROR: Package installation failed. Check the messages above.
    pause
    exit /b 1
)

echo.
echo ==========================================
echo Setup completed successfully!
echo ==========================================
echo To start the app later, run:
echo .venv\Scripts\python.exe backend\app.py
echo.
pause
