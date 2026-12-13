@echo off
title AI Travel Planner
cd /d "%~dp0"
where node >nul 2>nul || (echo Node.js is not installed. Get it from https://nodejs.org then run this file again. & pause & exit /b)
if not exist node_modules (echo Installing packages... & call npm install)
call npm run dev -- --open
pause
