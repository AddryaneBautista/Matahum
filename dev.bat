@echo off
set ROOT=%~dp0
start "Backend" /D "%ROOT%backend" cmd /k "mvnw.cmd spring-boot:run"
start "Frontend" /D "%ROOT%frontend" cmd /k "npm run dev"
