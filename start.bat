@echo off
REM Local AI Chat - starts a tiny local web server and opens the app.
REM Serving from http://localhost lets Ollama accept requests without extra setup.
cd /d "%~dp0"
set PORT=8765

set PY=
where py >nul 2>nul && set PY=py -3
if not defined PY where python >nul 2>nul && set PY=python
if not defined PY (
  echo Python 3 is required to run the local server.
  echo Install it from https://www.python.org/downloads/ and run this file again,
  echo or use the online version: https://saif-siddiqui06.github.io/local-ai-chat/
  pause
  exit /b 1
)

echo.
echo   Local AI Chat is running at http://localhost:%PORT%/
echo   Keep this window open while you chat. Close it to stop.
echo.
start "" /b cmd /c "timeout /t 1 /nobreak >nul & start "" http://localhost:%PORT%/"
%PY% -m http.server %PORT% --bind 127.0.0.1
pause
