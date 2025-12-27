@echo off
echo Stopping any running Node.js processes...
taskkill /F /IM node.exe >nul 2>&1

cd /d "%~dp0"
echo.
echo Cleaning up old dependencies...
if exist node_modules rmdir /s /q node_modules
if exist package-lock.json del package-lock.json

echo.
echo Installing dependencies. This might take a few minutes...
call npm install
call npm install react-router-dom axios lucide-react --save

echo.
echo Verifying installation...
if exist "node_modules\react-router-dom" (
    echo SUCCESS: react-router-dom installed.
) else (
    echo ERROR: react-router-dom failed to install.
    pause
    exit /b 1
)

echo.
echo Starting development server...
npm run dev
pause
