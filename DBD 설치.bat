@echo off
setlocal
set "INSTALL_DIR=%USERPROFILE%\Desktop\DBD"
set "SOURCE_DIR=%~dp0dbd-game"
set "SERVER_FILE=%~dp0server-url.txt"

echo Installing DBD...
if not exist "%INSTALL_DIR%" mkdir "%INSTALL_DIR%"
xcopy "%SOURCE_DIR%\*" "%INSTALL_DIR%\" /E /I /Y >nul

set "SERVER_URL=ws://localhost:3000"
if exist "%SERVER_FILE%" set /p SERVER_URL=<"%SERVER_FILE%"
if "%SERVER_URL%"=="" set "SERVER_URL=ws://localhost:3000"

> "%INSTALL_DIR%\config.js" echo window.DBD_SERVER_URL = "%SERVER_URL%";

> "%INSTALL_DIR%\DBD ??.bat" echo @echo off
>> "%INSTALL_DIR%\DBD ??.bat" echo start "" "%%~dp0index.html"

start "" "%INSTALL_DIR%\index.html"
echo.
echo DBD installed to: %INSTALL_DIR%
echo Server URL: %SERVER_URL%
echo.
pause
