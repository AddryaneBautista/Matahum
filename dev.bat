@echo off
set ROOT=%~dp0

if /I "%1"=="start" goto start
if /I "%1"=="stop" goto stop
echo Usage: dev.bat start ^| stop
exit /b 1

:start
start "Backend" /D "%ROOT%backend" cmd /k "title Backend && mvnw.cmd spring-boot:run"
start "Frontend" /D "%ROOT%frontend" cmd /k "title Frontend && npm run dev"
exit /b

:stop
taskkill /FI "WINDOWTITLE eq Backend*" /T /F
taskkill /FI "WINDOWTITLE eq Frontend*" /T /F
exit /b
