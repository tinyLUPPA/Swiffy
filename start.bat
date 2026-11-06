@echo off
title Flash Arcade - Web SWF Player
cd /d "%~dp0"

echo ============================================================
echo   Launching Flash Arcade - Web SWF Player...
echo ============================================================

where python >nul 2>&1
if %ERRORLEVEL% EQU 0 (
    echo Starting Python server...
    python server.py
    goto end
)

where node >nul 2>&1
if %ERRORLEVEL% EQU 0 (
    echo Starting Node.js server...
    node server.js
    goto end
)

echo [!] Neither Python nor Node.js was found on PATH.
echo [!] Attempting to open index.html directly in your default browser...
start "" "index.html"

:end
pause
