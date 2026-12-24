@echo off
title Ghost Force Studio - localhost:3001
cd /d "%~dp0"
where node >nul 2>nul || (echo Node.js nije instaliran. Preuzmi ga sa https://nodejs.org & pause & exit /b 1)
if not exist "node_modules\next" call npm install
start "" /min cmd /c "timeout /t 6 /nobreak >nul & start http://localhost:3001"
call npx next dev -p 3001
pause
