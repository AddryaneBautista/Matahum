@echo off
set ROOT=%~dp0

if /I "%1"=="start" goto start
if /I "%1"=="stop" goto stop
echo Usage: dev.bat start ^| stop
exit /b 1

:start
if exist "%ROOT%backend\.env" (
  for /F "usebackq eol=# tokens=1,* delims==" %%A in ("%ROOT%backend\.env") do (
    if not "%%A"=="" set "%%A=%%B"
  )
)
if not defined DB_URL set "DB_URL=jdbc:mysql://localhost:3306/dbmatahum?serverTimezone=Asia/Manila&allowPublicKeyRetrieval=true&useSSL=false"
if not defined DB_USERNAME set "DB_USERNAME=root"
if not defined JWT_SECRET set "JWT_SECRET=dev-only-matahum-secret-not-for-production"
if not defined COOKIE_SECURE set "COOKIE_SECURE=false"
if defined DB_PASSWORD (
  start "Backend" /D "%ROOT%backend" cmd /k "title Backend && mvnw.cmd spring-boot:run"
) else (
  start "Backend" /D "%ROOT%backend" cmd /k "title Backend && mvnw.cmd spring-boot:run -Dspring-boot.run.arguments=--spring.datasource.password="
)
start "Frontend" /D "%ROOT%frontend" cmd /k "title Frontend && npm run dev"
exit /b

:stop
taskkill /FI "WINDOWTITLE eq Backend*" /T /F
taskkill /FI "WINDOWTITLE eq Frontend*" /T /F
exit /b
