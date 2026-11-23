@echo off
set ROOT=%~dp0
start "backend" cmd /k "cd /d %ROOT%backend && .\mvnw.cmd spring-boot:run"
start "frontend" cmd /k "cd /d %ROOT%frontend && npm run dev"
